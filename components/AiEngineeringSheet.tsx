'use client';

import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock3,
  Download,
  ExternalLink,
  FileText,
  Play,
  Search,
  SkipForward,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  aiFreeResources,
  aiLevels,
  aiPhases,
  aiProjects,
  aiResearchPapers,
  aiSubtopics,
  aiTopics,
} from '../data/aiEngineering';
import type { AiProgressEntry, AiStatus, AiStoreState, AiSubtopic } from '../data/aiTypes';
import {
  AI_PRIORITY_BADGE,
  AI_STATUS_LABELS,
  bulkMarkSubtopics,
  computeGroupedProgress,
  cycleAiStatus,
  exportAiProgressCsv,
  exportAiProgressJson,
  filterAiPapers,
  filterAiResources,
  filterAiSubtopics,
  getEntry,
  getNextRecommendedTask,
  getProjectStatus,
  getUnmetPrerequisites,
  parseAndValidateImportJson,
  summarizeSubtopics,
  updateProjectStatus,
  updateSubtopicEntry,
} from '../lib/aiProgressRepo';
import { AiStudyModal } from './AiStudyModal';

type AiEngineeringSheetProps = {
  state: AiStoreState;
  storageError: string | null;
  onChangeState: (next: AiStoreState) => void;
};

type AiTab = 'curriculum' | 'projects' | 'papers' | 'resources';

const RESOURCE_TYPES = ['All', 'Course', 'Docs', 'Guide', 'Book', 'Video', 'Repo', 'Paper', 'Roadmap'];

function downloadText(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function StatusIcon({ status }: { status: AiStatus }) {
  if (status === 'completed') return <Check size={15} />;
  if (status === 'in_progress') return <Clock3 size={15} />;
  if (status === 'skipped') return <SkipForward size={14} />;
  return <Circle size={15} />;
}

export function AiEngineeringSheet({
  state,
  storageError,
  onChangeState,
}: AiEngineeringSheetProps) {
  const [tab, setTab] = useState<AiTab>('curriculum');

  // Curriculum filters
  const [query, setQuery] = useState('');
  const [phase, setPhase] = useState('All');
  const [level, setLevel] = useState('All');
  const [priority, setPriority] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [topic, setTopic] = useState('All');
  const [resourceType, setResourceType] = useState('All');

  // Module / subtopic expansion
  const [openModules, setOpenModules] = useState<Record<string, boolean>>({
    'L0::Programming & Python': true,
  });
  const [openSubtopics, setOpenSubtopics] = useState<Record<string, boolean>>({});
  const [studyId, setStudyId] = useState<string | null>(null);

  // Research Library filters
  const [paperQuery, setPaperQuery] = useState('');
  const [paperLevel, setPaperLevel] = useState('All');
  const [paperTopic, setPaperTopic] = useState('All');

  // Free Resources filters
  const [resQuery, setResQuery] = useState('');
  const [resTopicTag, setResTopicTag] = useState('All');
  const [resType, setResType] = useState('All');

  // Projects filters
  const [projPriority, setProjPriority] = useState('All');
  const [projStatus, setProjStatus] = useState('All');

  // Feedback banner for import/export
  const [notice, setNotice] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const byId = useMemo(() => new Map(aiSubtopics.map(s => [s.id, s])), []);
  const wholeSummary = useMemo(() => summarizeSubtopics(aiSubtopics, state), [state]);
  const phaseProgress = useMemo(
    () => computeGroupedProgress(aiSubtopics, state, s => s.phase),
    [state]
  );
  const levelProgress = useMemo(
    () => computeGroupedProgress(aiSubtopics, state, s => s.level),
    [state]
  );
  const nextRec = useMemo(() => getNextRecommendedTask(aiSubtopics, state), [state]);

  const hasActiveFilters =
    query.trim() !== '' ||
    phase !== 'All' ||
    level !== 'All' ||
    priority !== 'All' ||
    statusFilter !== 'All' ||
    topic !== 'All' ||
    resourceType !== 'All';

  const filteredSubtopics = useMemo(
    () =>
      filterAiSubtopics(aiSubtopics, state, {
        query,
        phase,
        level,
        priority,
        status: statusFilter,
        topic,
        resourceType,
      }),
    [state, query, phase, level, priority, statusFilter, topic, resourceType]
  );

  // Group filtered subtopics by level + module
  const moduleGroups = useMemo(() => {
    const map = new Map<string, { key: string; phase: string; level: string; module: string; items: AiSubtopic[] }>();
    for (const s of filteredSubtopics) {
      const key = `${s.level}::${s.module}`;
      const existing = map.get(key);
      if (existing) existing.items.push(s);
      else map.set(key, { key, phase: s.phase, level: s.level, module: s.module, items: [s] });
    }
    return Array.from(map.values());
  }, [filteredSubtopics]);

  const filteredPapers = useMemo(
    () => filterAiPapers(aiResearchPapers, paperQuery, paperLevel, paperTopic),
    [paperQuery, paperLevel, paperTopic]
  );

  const paperTopics = useMemo(() => {
    const set = new Set<string>();
    for (const p of aiResearchPapers) {
      for (const t of p.topics) set.add(t);
    }
    return ['All', ...Array.from(set).sort()];
  }, []);

  const resourceTags = useMemo(() => {
    const set = new Set<string>();
    for (const r of aiFreeResources) {
      for (const t of r.topicTags) set.add(t);
    }
    return ['All', ...Array.from(set).sort()];
  }, []);

  const filteredResources = useMemo(
    () => filterAiResources(aiFreeResources, resQuery, resTopicTag, resType),
    [resQuery, resTopicTag, resType]
  );

  const filteredProjects = useMemo(() => {
    return aiProjects.filter(p => {
      if (projPriority !== 'All' && p.priority !== projPriority) return false;
      if (projStatus !== 'All' && getProjectStatus(state, p.id) !== projStatus) return false;
      return true;
    });
  }, [projPriority, projStatus, state]);

  const completedProjectsCount = useMemo(
    () => aiProjects.filter(p => getProjectStatus(state, p.id) === 'completed').length,
    [state]
  );

  const handleSubtopicPatch = (id: string, patch: Partial<AiProgressEntry>) => {
    onChangeState(updateSubtopicEntry(state, id, patch));
  };

  const handleCycleSubtopic = (id: string) => {
    const cur = getEntry(state, id).status;
    handleSubtopicPatch(id, { status: cycleAiStatus(cur) });
  };

  const handleMarkLevelKnown = (targetLevel: string) => {
    const ids = aiSubtopics.filter(s => s.level === targetLevel).map(s => s.id);
    if (ids.length === 0) return;
    onChangeState(bulkMarkSubtopics(state, ids, 'completed'));
    setNotice({ kind: 'ok', text: `Marked all ${ids.length} topics in ${targetLevel} as Completed.` });
  };

  const handleExportJson = () => {
    downloadText('ai-engineering-progress.json', exportAiProgressJson(state), 'application/json');
    setNotice({ kind: 'ok', text: 'Exported progress as JSON.' });
  };

  const handleExportCsv = () => {
    downloadText('ai-engineering-progress.csv', exportAiProgressCsv(aiSubtopics, state), 'text/csv');
    setNotice({ kind: 'ok', text: 'Exported progress as CSV.' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseAndValidateImportJson(text);
      if (!parsed.ok) {
        setNotice({ kind: 'err', text: parsed.error });
        return;
      }
      onChangeState(parsed.state);
      setNotice({
        kind: 'ok',
        text: `Imported ${Object.keys(parsed.state.subtopics).length} subtopic records and ${Object.keys(parsed.state.projects).length} project statuses.`,
      });
    } catch {
      setNotice({ kind: 'err', text: 'Failed to read selected import file.' });
    }
  };

  const resetFilters = () => {
    setQuery('');
    setPhase('All');
    setLevel('All');
    setPriority('All');
    setStatusFilter('All');
    setTopic('All');
    setResourceType('All');
  };

  const studySubtopic = studyId ? byId.get(studyId) ?? null : null;
  const studyPrereqs = studySubtopic
    ? studySubtopic.prerequisiteIds
        .map(pid => byId.get(pid))
        .filter((x): x is AiSubtopic => !!x)
        .map(item => {
          const st = getEntry(state, item.id).status;
          return { item, met: st === 'completed' || st === 'skipped' };
        })
    : [];

  return (
    <section className="detail-panel sheet-panel">
      <div className="detail-top">
        <div>
          <div className="eyebrow">CAMPUSX L0–L15 · 7 PHASES · 91 SUBTOPICS</div>
          <h2>AI Engineering Mastery</h2>
          <p>
            End-to-end roadmap combining Python, ML/DL foundations, transformers, RAG, agents, MCP,
            evals, security, LLMOps, multimodal AI, fine-tuning, portfolio builds, and interview prep.
          </p>
        </div>
        <div className="detail-count">
          <strong>
            {wholeSummary.completed}
            <span>/{wholeSummary.total}</span>
          </strong>
          <small>{wholeSummary.pctCompleted}% COMPLETED</small>
        </div>
      </div>

      <div className="detail-progress">
        <div style={{ width: `${wholeSummary.pctCompleted}%` }} />
      </div>

      <div className="ai-mini-stats">
        <span><b>{wholeSummary.inProgress}</b> in progress</span>
        <span><b>{wholeSummary.skipped}</b> skipped</span>
        <span><b>{wholeSummary.completedHours}/{wholeSummary.totalHours}h</b> est. effort</span>
        <span><b>{completedProjectsCount}/{aiProjects.length}</b> projects</span>
        <div className="io-actions">
          <button type="button" className="reveal-btn" onClick={handleExportJson}>
            <Download size={12} /> JSON
          </button>
          <button type="button" className="reveal-btn" onClick={handleExportCsv}>
            <Download size={12} /> CSV
          </button>
          <button
            type="button"
            className="reveal-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={12} /> Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            className="sr-only-input"
            onChange={handleImportFile}
          />
        </div>
      </div>

      {storageError && <div className="error-banner">{storageError}</div>}
      {notice && (
        <div className={notice.kind === 'err' ? 'error-banner' : 'ok-banner'}>
          <span>{notice.text}</span>
          <button type="button" onClick={() => setNotice(null)} aria-label="Dismiss notice">
            Dismiss
          </button>
        </div>
      )}

      <div className="tab-bar" role="tablist" aria-label="AI Engineering Mastery views">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'curriculum'}
          className={`tab-btn ${tab === 'curriculum' ? 'active' : ''}`}
          onClick={() => setTab('curriculum')}
        >
          Curriculum <span>{aiSubtopics.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'projects'}
          className={`tab-btn ${tab === 'projects' ? 'active' : ''}`}
          onClick={() => setTab('projects')}
        >
          Projects <span>{aiProjects.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'papers'}
          className={`tab-btn ${tab === 'papers' ? 'active' : ''}`}
          onClick={() => setTab('papers')}
        >
          Research Library <span>{aiResearchPapers.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'resources'}
          className={`tab-btn ${tab === 'resources' ? 'active' : ''}`}
          onClick={() => setTab('resources')}
        >
          Free Resources <span>{aiFreeResources.length}</span>
        </button>
      </div>

      {tab === 'curriculum' && (
        <div className="ai-curriculum-wrap">
          <div className="ai-action-grid">
            <div className="ai-focus-card rec-card">
              <div className="mini-label">
                <Sparkles size={11} /> NEXT RECOMMENDED TASK
              </div>
              {nextRec.task ? (
                <>
                  <h3>
                    {nextRec.task.level} · {nextRec.task.topic}
                  </h3>
                  <p>{nextRec.task.subtopic}</p>
                  <div className="focus-actions">
                    <span className="muted-caption">{nextRec.reason}</span>
                    <button
                      type="button"
                      className="save-note inline-cta"
                      onClick={() => setStudyId(nextRec.task!.id)}
                    >
                      <Play size={12} /> Study now
                    </button>
                  </div>
                </>
              ) : (
                <p>{nextRec.reason}</p>
              )}
            </div>

            <div className="ai-focus-card start-card">
              <div className="mini-label">START HERE / FAST-TRACK</div>
              <h3>New to AI engineering or already experienced?</h3>
              <p>
                Beginners start at <strong>L0 · Python for AI engineering</strong>. Already know a
                level? Mark it completed so prerequisite unlocking jumps you ahead.
              </p>
              <div className="focus-actions">
                <button
                  type="button"
                  className="reveal-btn"
                  onClick={() => setStudyId('ai-r-02')}
                >
                  Open L0 start <ArrowRight size={12} />
                </button>
                <button
                  type="button"
                  className="reveal-btn"
                  onClick={() => handleMarkLevelKnown(level !== 'All' ? level : 'L0')}
                >
                  Mark {level !== 'All' ? level : 'L0'} known
                </button>
              </div>
            </div>
          </div>

          <div className="phase-strip">
            {phaseProgress.map(({ key, summary }) => (
              <button
                key={key}
                type="button"
                className={`phase-pill ${phase === key ? 'active' : ''}`}
                onClick={() => setPhase(phase === key ? 'All' : key)}
              >
                <div className="phase-pill-top">
                  <b>{key}</b>
                  <span>
                    {summary.completed}/{summary.total}
                  </span>
                </div>
                <div className="tiny-progress-bar">
                  <i style={{ width: `${summary.pctCompleted}%` }} />
                </div>
              </button>
            ))}
          </div>

          <div className="level-strip" aria-label="Filter by CampusX level">
            <button
              type="button"
              className={`lvl-chip ${level === 'All' ? 'active' : ''}`}
              onClick={() => setLevel('All')}
            >
              All
            </button>
            {levelProgress.map(({ key, summary }) => (
              <button
                key={key}
                type="button"
                className={`lvl-chip ${level === key ? 'active' : ''} ${summary.completed === summary.total ? 'done' : ''}`}
                onClick={() => setLevel(level === key ? 'All' : key)}
                title={`${key}: ${summary.completed}/${summary.total} completed`}
              >
                {key} <span>{summary.completed}/{summary.total}</span>
              </button>
            ))}
          </div>

          <div className="filter-bar">
            <div className="search compact-search">
              <Search size={15} />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search topic, subtopic, resource, paper, notes..."
                aria-label="Search AI Engineering curriculum"
              />
            </div>
            <select value={phase} onChange={e => setPhase(e.target.value)} aria-label="Filter by phase">
              <option value="All">All phases</option>
              {aiPhases.map(ph => (
                <option key={ph} value={ph}>
                  {ph}
                </option>
              ))}
            </select>
            <select value={level} onChange={e => setLevel(e.target.value)} aria-label="Filter by level">
              <option value="All">All levels</option>
              {aiLevels.map(lv => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
            <select value={priority} onChange={e => setPriority(e.target.value)} aria-label="Filter by priority">
              <option value="All">All priorities</option>
              <option value="Core">Core</option>
              <option value="Optional depth">Optional depth</option>
              <option value="Advanced">Advanced</option>
            </select>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} aria-label="Filter by status">
              <option value="All">All status</option>
              <option value="not_started">Not started</option>
              <option value="in_progress">In progress</option>
              <option value="completed">Completed</option>
              <option value="skipped">Skipped</option>
            </select>
            <select value={topic} onChange={e => setTopic(e.target.value)} aria-label="Filter by topic">
              <option value="All">All topics</option>
              {aiTopics.map(t => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <select
              value={resourceType}
              onChange={e => setResourceType(e.target.value)}
              aria-label="Filter by resource type"
            >
              {RESOURCE_TYPES.map(rt => (
                <option key={rt} value={rt}>
                  {rt === 'All' ? 'All resource types' : rt}
                </option>
              ))}
            </select>
            {hasActiveFilters && (
              <button type="button" className="reveal-btn" onClick={resetFilters}>
                Clear
              </button>
            )}
          </div>

          <div className="problem-toolbar">
            <b>
              Showing <span>({filteredSubtopics.length} of {aiSubtopics.length} subtopics across {moduleGroups.length} modules)</span>
            </b>
            <span className="toolbar-note">Click status icon to cycle · Click Study for focused session</span>
          </div>

          <div className="module-stack">
            {moduleGroups.map(mod => {
              const modSummary = summarizeSubtopics(mod.items, state);
              const isOpen = hasActiveFilters || !!openModules[mod.key];
              return (
                <div className={`module-card ${isOpen ? 'open' : ''}`} key={mod.key}>
                  <button
                    type="button"
                    className="module-head"
                    onClick={() =>
                      setOpenModules(prev => ({ ...prev, [mod.key]: !prev[mod.key] }))
                    }
                    aria-expanded={isOpen}
                  >
                    <div className="module-head-left">
                      <span className="num-tag">{mod.level}</span>
                      <b>{mod.module}</b>
                      <span className="muted-caption">{mod.phase}</span>
                    </div>
                    <div className="module-head-right">
                      <div className="tiny-progress-bar wide">
                        <i style={{ width: `${modSummary.pctCompleted}%` }} />
                      </div>
                      <span className="module-count">
                        {modSummary.completed}/{modSummary.total}
                      </span>
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="module-body">
                      {mod.items.map(item => {
                        const entry = getEntry(state, item.id);
                        const rowOpen = !!openSubtopics[item.id];
                        const unmet = getUnmetPrerequisites(item, byId, state);
                        const effHours = entry.effortHours ?? item.defaultEffortHours;

                        return (
                          <article className="subtopic-item" key={item.id}>
                            <div className="subtopic-row">
                              <button
                                type="button"
                                className={`ai-status-btn st-${entry.status}`}
                                title={`Status: ${AI_STATUS_LABELS[entry.status]} (click to cycle)`}
                                onClick={() => handleCycleSubtopic(item.id)}
                                aria-label={`Cycle status for ${item.topic}`}
                              >
                                <StatusIcon status={entry.status} />
                              </button>

                              <button
                                type="button"
                                className="practice-main"
                                onClick={() =>
                                  setOpenSubtopics(prev => ({ ...prev, [item.id]: !prev[item.id] }))
                                }
                                aria-expanded={rowOpen}
                              >
                                <div className="practice-title-line">
                                  <b>{item.topic}</b>
                                  <span className={`badge ai-prio ${AI_PRIORITY_BADGE[item.priority]}`}>
                                    {item.priority}
                                  </span>
                                  {unmet.length > 0 && entry.status === 'not_started' && (
                                    <span className="badge unverified">
                                      {unmet.length} prereq pending
                                    </span>
                                  )}
                                </div>
                                <div className="subtopic-desc">{item.subtopic}</div>
                                <div className="problem-meta wrap-meta">
                                  <span>{effHours}h est</span>
                                  {entry.confidence > 0 && <span>· Conf {entry.confidence}/5</span>}
                                  {entry.lastStudied && <span>· {entry.lastStudied}</span>}
                                  {entry.notes && <span className="has-note">· NOTE</span>}
                                </div>
                              </button>

                              <div className="practice-right">
                                <button
                                  type="button"
                                  className="reveal-btn compact-btn"
                                  onClick={() => setStudyId(item.id)}
                                >
                                  <Play size={11} /> Study
                                </button>
                                <button
                                  type="button"
                                  className="expand-btn"
                                  onClick={() =>
                                    setOpenSubtopics(prev => ({
                                      ...prev,
                                      [item.id]: !prev[item.id],
                                    }))
                                  }
                                  aria-label={rowOpen ? 'Collapse details' : 'Expand details'}
                                >
                                  {rowOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                                </button>
                              </div>
                            </div>

                            {rowOpen && (
                              <div className="subtopic-detail">
                                <div className="concept-split">
                                  <div className="mini-panel">
                                    <div className="mini-panel-title">Outcome</div>
                                    <p className="study-text">{item.outcome}</p>
                                  </div>
                                  <div className="mini-panel">
                                    <div className="mini-panel-title">Hands-on task</div>
                                    <p className="study-text">{item.task}</p>
                                  </div>
                                </div>

                                <div className="chip-row">
                                  {item.resources.map((r, i) => (
                                    <a
                                      key={`${r.url}-${i}`}
                                      href={r.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="ext-link-pill"
                                    >
                                      {r.type}: {r.label} <ExternalLink size={10} />
                                    </a>
                                  ))}
                                  {entry.customResources.map((r, i) => (
                                    <a
                                      key={`cr-${r.url}-${i}`}
                                      href={r.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="ext-link-pill"
                                    >
                                      Custom: {r.label} <ExternalLink size={10} />
                                    </a>
                                  ))}
                                </div>

                                {(item.papers.length > 0 || entry.customPapers.length > 0) && (
                                  <div className="chip-row">
                                    {item.papers.map((p, i) => (
                                      <a
                                        key={`${p.url}-${i}`}
                                        href={p.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="op-chip link-chip"
                                      >
                                        <FileText size={10} /> {p.citation} <ExternalLink size={10} />
                                      </a>
                                    ))}
                                    {entry.customPapers.map((p, i) => (
                                      <a
                                        key={`cp-${p.url}-${i}`}
                                        href={p.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="op-chip link-chip"
                                      >
                                        <FileText size={10} /> {p.citation} <ExternalLink size={10} />
                                      </a>
                                    ))}
                                  </div>
                                )}

                                {item.prerequisiteIds.length > 0 && (
                                  <div className="muted-caption">
                                    Prerequisites:{' '}
                                    {item.prerequisiteIds
                                      .map(pid => byId.get(pid))
                                      .filter((x): x is AiSubtopic => !!x)
                                      .map(p => `${p.level} ${p.topic}`)
                                      .join(' · ')}
                                  </div>
                                )}
                              </div>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            {moduleGroups.length === 0 && (
              <div className="empty">No subtopics match your active filters.</div>
            )}
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <>
          <div className="filter-bar">
            <select value={projPriority} onChange={e => setProjPriority(e.target.value)} aria-label="Filter projects by priority">
              <option value="All">All priorities</option>
              <option value="Core">Core</option>
              <option value="Advanced">Advanced</option>
            </select>
            <select value={projStatus} onChange={e => setProjStatus(e.target.value)} aria-label="Filter projects by status">
              <option value="All">All status</option>
              <option value="not_started">Not started</option>
              <option value="in_progress">In progress</option>
              <option value="completed">Completed</option>
              <option value="skipped">Skipped</option>
            </select>
          </div>
          <div className="resource-grid">
            {filteredProjects.map(p => {
              const st = getProjectStatus(state, p.id);
              return (
                <article className="project-card" key={p.id}>
                  <div className="resource-head">
                    <div className="practice-title-line">
                      <span className="num-tag">{p.code}</span>
                      <span className={`badge ai-prio ${AI_PRIORITY_BADGE[p.priority]}`}>
                        {p.priority}
                      </span>
                    </div>
                    <span className="op-chip">{p.roadmapLevels}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.scope}</p>
                  <select
                    value={st}
                    onChange={e =>
                      onChangeState(updateProjectStatus(state, p.id, e.target.value as AiStatus))
                    }
                    aria-label={`Status for project ${p.name}`}
                    className={`proj-status-select st-${st}`}
                  >
                    <option value="not_started">Not started</option>
                    <option value="in_progress">In progress</option>
                    <option value="completed">Completed</option>
                    <option value="skipped">Skipped</option>
                  </select>
                </article>
              );
            })}
            {filteredProjects.length === 0 && (
              <div className="empty">No projects match the active filters.</div>
            )}
          </div>
        </>
      )}

      {tab === 'papers' && (
        <>
          <div className="filter-bar">
            <div className="search compact-search">
              <Search size={15} />
              <input
                value={paperQuery}
                onChange={e => setPaperQuery(e.target.value)}
                placeholder="Search title, author, topic, or why read..."
                aria-label="Search research papers"
              />
            </div>
            <select value={paperLevel} onChange={e => setPaperLevel(e.target.value)} aria-label="Filter papers by level">
              <option value="All">All levels</option>
              {aiLevels.map(lv => (
                <option key={lv} value={lv}>
                  {lv}
                </option>
              ))}
            </select>
            <select value={paperTopic} onChange={e => setPaperTopic(e.target.value)} aria-label="Filter papers by topic">
              {paperTopics.map(t => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All topics' : t}
                </option>
              ))}
            </select>
          </div>
          <div className="resource-grid">
            {filteredPapers.map(p => (
              <a
                key={p.id}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-head">
                  <span className="op-chip">{p.whyRead}</span>
                  <ExternalLink size={13} />
                </div>
                <h3>{p.title}</h3>
                <p>{p.authorsYear}</p>
                <div className="chip-row">
                  {p.levels.map(lv => (
                    <span className="num-tag" key={lv}>
                      {lv}
                    </span>
                  ))}
                  {p.topics.slice(0, 2).map(t => (
                    <span className="muted-caption" key={t}>
                      · {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
            {filteredPapers.length === 0 && (
              <div className="empty">No research papers match your search.</div>
            )}
          </div>
        </>
      )}

      {tab === 'resources' && (
        <>
          <div className="filter-bar">
            <div className="search compact-search">
              <Search size={15} />
              <input
                value={resQuery}
                onChange={e => setResQuery(e.target.value)}
                placeholder="Search provider, resource, or topic..."
                aria-label="Search free resources"
              />
            </div>
            <select value={resTopicTag} onChange={e => setResTopicTag(e.target.value)} aria-label="Filter resources by topic">
              {resourceTags.map(t => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All topics' : t}
                </option>
              ))}
            </select>
            <select value={resType} onChange={e => setResType(e.target.value)} aria-label="Filter resources by type">
              {RESOURCE_TYPES.map(rt => (
                <option key={rt} value={rt}>
                  {rt === 'All' ? 'All types' : rt}
                </option>
              ))}
            </select>
          </div>
          <div className="resource-grid">
            {filteredResources.map(r => (
              <a
                key={r.id}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="resource-card"
              >
                <div className="resource-head">
                  <div className="practice-title-line">
                    <span className="op-chip">{r.type}</span>
                    <span className="muted-caption">{r.use}</span>
                  </div>
                  <ExternalLink size={13} />
                </div>
                <h3>
                  {r.provider} — {r.resource}
                </h3>
                <p>{r.bestFor}</p>
                <div className="chip-row">
                  {r.topicTags.map(t => (
                    <span className="muted-caption" key={t}>
                      <BookOpen size={10} /> {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
            {filteredResources.length === 0 && (
              <div className="empty">No free resources match your search.</div>
            )}
          </div>
        </>
      )}

      <div className="legend">
        <span><i className="legend-dot todo" /> Not started</span>
        <span><i className="legend-dot doing" /> In progress</span>
        <span><i className="legend-dot done" /> Completed</span>
        <span><i className="legend-dot skipped" /> Skipped</span>
      </div>

      {studySubtopic && (
        <AiStudyModal
          subtopic={studySubtopic}
          entry={getEntry(state, studySubtopic.id)}
          prerequisites={studyPrereqs}
          onUpdate={patch => handleSubtopicPatch(studySubtopic.id, patch)}
          onClose={() => setStudyId(null)}
          onOpenSubtopic={id => setStudyId(id)}
        />
      )}
    </section>
  );
}
