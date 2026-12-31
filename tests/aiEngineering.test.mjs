import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aiFreeResources,
  aiLevels,
  aiPhases,
  aiProjects,
  aiResearchPapers,
  aiSubtopics,
} from '../data/aiEngineering.ts';
import {
  bulkMarkSubtopics,
  computeGroupedProgress,
  createEmptyAiState,
  exportAiProgressCsv,
  exportAiProgressJson,
  filterAiPapers,
  filterAiResources,
  filterAiSubtopics,
  getNextRecommendedTask,
  getUnmetPrerequisites,
  isSafeHttpUrl,
  parseAndValidateImportJson,
  summarizeSubtopics,
  updateProjectStatus,
  updateSubtopicEntry,
} from '../lib/aiProgressRepo.ts';

test('seed integrity: exact workbook row counts and unique stable IDs', () => {
  assert.equal(aiSubtopics.length, 91, 'Roadmap Tracker must have 91 rows');
  assert.equal(aiFreeResources.length, 32, 'Free Resources must have 32 rows');
  assert.equal(aiResearchPapers.length, 36, 'Research Papers must have 36 rows');
  assert.equal(aiProjects.length, 14, 'Projects must have 14 rows');
  assert.equal(aiPhases.length, 7, 'Must have 7 phases');
  assert.equal(aiLevels.length, 16, 'Must have 16 levels (L0-L15)');

  const subIds = new Set(aiSubtopics.map(s => s.id));
  assert.equal(subIds.size, 91, 'Subtopic IDs must be unique');
  assert.equal(new Set(aiSubtopics.map(s => s.workbookRow)).size, 91, 'Every workbook row appears once');

  const resIds = new Set(aiFreeResources.map(r => r.id));
  assert.equal(resIds.size, 32, 'Resource IDs must be unique');

  const papIds = new Set(aiResearchPapers.map(p => p.id));
  assert.equal(papIds.size, 36, 'Paper IDs must be unique');

  const projIds = new Set(aiProjects.map(p => p.id));
  assert.equal(projIds.size, 14, 'Project IDs must be unique');

  for (const s of aiSubtopics) {
    assert.ok(s.phase && s.level && s.module && s.topic && s.subtopic, `Missing text in ${s.id}`);
    assert.ok(['Core', 'Optional depth', 'Advanced'].includes(s.priority), `Bad priority in ${s.id}`);
    for (const r of s.resources) {
      assert.ok(isSafeHttpUrl(r.url), `Invalid resource URL in ${s.id}: ${r.url}`);
    }
    for (const p of s.papers) {
      assert.ok(isSafeHttpUrl(p.url), `Invalid paper URL in ${s.id}: ${p.url}`);
    }
    for (const pid of s.prerequisiteIds) {
      assert.ok(subIds.has(pid), `Dangling prereq ${pid} in ${s.id}`);
    }
  }
});

test('prerequisite graph is acyclic (DAG)', () => {
  const byId = new Map(aiSubtopics.map(s => [s.id, s]));
  const visiting = new Set();
  const visited = new Set();

  function dfs(id) {
    if (visited.has(id)) return;
    assert.ok(!visiting.has(id), `Cycle detected involving ${id}`);
    visiting.add(id);
    const node = byId.get(id);
    for (const pid of node.prerequisiteIds) dfs(pid);
    visiting.delete(id);
    visited.add(id);
  }

  for (const s of aiSubtopics) dfs(s.id);
  assert.equal(visited.size, 91);
});

test('progress calculations and editable effort hours', () => {
  let state = createEmptyAiState();
  state = updateSubtopicEntry(state, 'ai-r-02', { status: 'completed', effortHours: 5, confidence: 4 });
  state = updateSubtopicEntry(state, 'ai-r-03', { status: 'in_progress' });
  state = updateSubtopicEntry(state, 'ai-r-04', { status: 'skipped' });

  const sum = summarizeSubtopics(aiSubtopics, state);
  assert.equal(sum.total, 91);
  assert.equal(sum.completed, 1);
  assert.equal(sum.inProgress, 1);
  assert.equal(sum.skipped, 1);
  assert.equal(sum.notStarted, 88);
  assert.equal(sum.completedHours, 5);

  const byPhase = computeGroupedProgress(aiSubtopics, state, s => s.phase);
  assert.equal(byPhase.length, 7);
  assert.equal(byPhase[0].summary.completed, 1);
});

test('next recommended task respects prerequisites and skipped items', () => {
  const byId = new Map(aiSubtopics.map(s => [s.id, s]));
  let state = createEmptyAiState();

  const first = getNextRecommendedTask(aiSubtopics, state);
  assert.equal(first.task?.id, 'ai-r-02');
  assert.equal(getUnmetPrerequisites(byId.get('ai-r-03'), byId, state).length, 1);

  // Marking ai-r-02 in_progress resumes it
  state = updateSubtopicEntry(state, 'ai-r-02', { status: 'in_progress' });
  assert.equal(getNextRecommendedTask(aiSubtopics, state).task?.id, 'ai-r-02');

  // Skipping ai-r-02 unlocks ai-r-03
  state = updateSubtopicEntry(state, 'ai-r-02', { status: 'skipped' });
  assert.equal(getUnmetPrerequisites(byId.get('ai-r-03'), byId, state).length, 0);
  const afterSkip = getNextRecommendedTask(aiSubtopics, state);
  assert.equal(afterSkip.task?.id, 'ai-r-03');

  // Bulk marking L0 completed unlocks L1 Core tasks
  const l0Ids = aiSubtopics.filter(s => s.level === 'L0').map(s => s.id);
  state = bulkMarkSubtopics(state, l0Ids, 'completed');
  const nextL1 = getNextRecommendedTask(aiSubtopics, state);
  assert.equal(nextL1.task?.level, 'L1');
  assert.equal(getUnmetPrerequisites(nextL1.task, byId, state).length, 0);
});

test('filters and search for subtopics, papers, and free resources', () => {
  let state = createEmptyAiState();
  state = updateSubtopicEntry(state, 'ai-r-49', { status: 'completed', notes: 'Built stdio MCP server' });

  const mcpMatches = filterAiSubtopics(aiSubtopics, state, {
    query: 'MCP',
    phase: 'All',
    level: 'All',
    priority: 'All',
    status: 'completed',
    topic: 'All',
    resourceType: 'All',
  });
  assert.equal(mcpMatches.length, 1);
  assert.equal(mcpMatches[0].id, 'ai-r-49');

  const papers = filterAiPapers(aiResearchPapers, 'Vaswani', 'L1', 'All');
  assert.ok(papers.length >= 1);
  assert.ok(papers[0].title.includes('Attention Is All You Need'));

  const resources = filterAiResources(aiFreeResources, 'Qdrant', 'RAG & Retrieval', 'Docs');
  assert.equal(resources.length, 1);
});

test('export/import JSON validates schema and strips unsafe URLs, CSV exports all rows', () => {
  let state = createEmptyAiState();
  state = updateSubtopicEntry(state, 'ai-r-02', {
    status: 'completed',
    confidence: 5,
    notes: 'Solid, "with quotes"',
    customResources: [{ label: 'Safe', url: 'https://example.com', type: 'Custom' }],
  });
  state = updateProjectStatus(state, 'ai-proj-p1', 'completed');

  const exported = exportAiProgressJson(state);
  const reimported = parseAndValidateImportJson(exported);
  assert.equal(reimported.ok, true);
  assert.equal(reimported.state.subtopics['ai-r-02'].confidence, 5);
  assert.equal(reimported.state.projects['ai-proj-p1'], 'completed');

  const badUrlJson = JSON.stringify({
    version: 1,
    subtopics: {
      'ai-r-02': {
        status: 'completed',
        customResources: [{ label: 'Bad', url: 'javascript:alert(1)' }],
      },
    },
  });
  const sanitized = parseAndValidateImportJson(badUrlJson);
  assert.equal(sanitized.ok, true);
  assert.equal(sanitized.state.subtopics['ai-r-02'].customResources.length, 0);

  assert.equal(parseAndValidateImportJson('{not json').ok, false);
  assert.equal(parseAndValidateImportJson('{"version": 99}').ok, false);

  const csv = exportAiProgressCsv(aiSubtopics, state);
  const lines = csv.split('\n');
  assert.equal(lines.length, 92, 'Header + 91 subtopic rows');
  assert.ok(csv.includes('"Solid, ""with quotes"""'));
});
