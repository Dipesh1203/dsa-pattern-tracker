import type {
  AiPaperItem,
  AiPaperRef,
  AiPriority,
  AiProgressEntry,
  AiResourceItem,
  AiResourceLink,
  AiStatus,
  AiStoreState,
  AiSubtopic,
} from '../data/aiTypes';

export const AI_STORAGE_KEY = 'patternlab-ai-engineering-v1';

export function createEmptyAiState(): AiStoreState {
  return {
    version: 1,
    subtopics: {},
    projects: {},
  };
}

export function createDefaultEntry(): AiProgressEntry {
  return {
    status: 'not_started',
    confidence: 0,
    notes: '',
    lastStudied: null,
    effortHours: null,
    customResources: [],
    customPapers: [],
  };
}

export function getEntry(state: AiStoreState, id: string): AiProgressEntry {
  const existing = state.subtopics[id];
  if (!existing) return createDefaultEntry();
  return {
    status: isValidStatus(existing.status) ? existing.status : 'not_started',
    confidence:
      typeof existing.confidence === 'number' && existing.confidence >= 0 && existing.confidence <= 5
        ? Math.round(existing.confidence)
        : 0,
    notes: typeof existing.notes === 'string' ? existing.notes : '',
    lastStudied: typeof existing.lastStudied === 'string' ? existing.lastStudied : null,
    effortHours:
      typeof existing.effortHours === 'number' && existing.effortHours > 0
        ? existing.effortHours
        : null,
    customResources: Array.isArray(existing.customResources) ? existing.customResources : [],
    customPapers: Array.isArray(existing.customPapers) ? existing.customPapers : [],
  };
}

export function getProjectStatus(state: AiStoreState, id: string): AiStatus {
  const st = state.projects[id];
  return isValidStatus(st) ? st : 'not_started';
}

export function isValidStatus(value: unknown): value is AiStatus {
  return (
    value === 'not_started' ||
    value === 'in_progress' ||
    value === 'completed' ||
    value === 'skipped'
  );
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function todayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function cycleAiStatus(status: AiStatus): AiStatus {
  if (status === 'not_started') return 'in_progress';
  if (status === 'in_progress') return 'completed';
  if (status === 'completed') return 'skipped';
  return 'not_started';
}

export function loadAiState(): { state: AiStoreState; error: string | null } {
  try {
    if (typeof window === 'undefined') {
      return { state: createEmptyAiState(), error: null };
    }
    const raw = window.localStorage.getItem(AI_STORAGE_KEY);
    if (!raw) return { state: createEmptyAiState(), error: null };
    const parsed = parseAndValidateImportJson(raw);
    if (!parsed.ok) {
      return { state: createEmptyAiState(), error: parsed.error };
    }
    return { state: parsed.state, error: null };
  } catch {
    return {
      state: createEmptyAiState(),
      error: 'Could not read saved AI Engineering progress from local storage.',
    };
  }
}

export function saveAiState(state: AiStoreState): string | null {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(state));
    }
    return null;
  } catch {
    return 'Failed to save AI Engineering progress to local storage.';
  }
}

export function updateSubtopicEntry(
  state: AiStoreState,
  id: string,
  patch: Partial<AiProgressEntry>,
  touchDate = true
): AiStoreState {
  const cur = getEntry(state, id);
  const next: AiProgressEntry = {
    ...cur,
    ...patch,
    lastStudied:
      patch.lastStudied !== undefined
        ? patch.lastStudied
        : touchDate
          ? todayIsoDate()
          : cur.lastStudied,
  };
  return {
    ...state,
    subtopics: {
      ...state.subtopics,
      [id]: next,
    },
  };
}

export function bulkMarkSubtopics(
  state: AiStoreState,
  ids: string[],
  status: AiStatus
): AiStoreState {
  const today = todayIsoDate();
  const nextSubtopics = { ...state.subtopics };
  for (const id of ids) {
    const cur = getEntry(state, id);
    nextSubtopics[id] = {
      ...cur,
      status,
      lastStudied: today,
    };
  }
  return {
    ...state,
    subtopics: nextSubtopics,
  };
}

export function updateProjectStatus(
  state: AiStoreState,
  id: string,
  status: AiStatus
): AiStoreState {
  return {
    ...state,
    projects: {
      ...state.projects,
      [id]: status,
    },
  };
}

export type ProgressSummary = {
  total: number;
  completed: number;
  inProgress: number;
  skipped: number;
  notStarted: number;
  pctCompleted: number;
  pctDoneOrSkipped: number;
  totalHours: number;
  completedHours: number;
};

export function summarizeSubtopics(
  items: AiSubtopic[],
  state: AiStoreState
): ProgressSummary {
  let completed = 0;
  let inProgress = 0;
  let skipped = 0;
  let notStarted = 0;
  let totalHours = 0;
  let completedHours = 0;

  for (const item of items) {
    const entry = getEntry(state, item.id);
    const hrs = entry.effortHours ?? item.defaultEffortHours;
    totalHours += hrs;
    if (entry.status === 'completed') {
      completed++;
      completedHours += hrs;
    } else if (entry.status === 'in_progress') {
      inProgress++;
    } else if (entry.status === 'skipped') {
      skipped++;
    } else {
      notStarted++;
    }
  }

  const total = items.length;
  return {
    total,
    completed,
    inProgress,
    skipped,
    notStarted,
    pctCompleted: total ? Math.round((completed / total) * 100) : 0,
    pctDoneOrSkipped: total ? Math.round(((completed + skipped) / total) * 100) : 0,
    totalHours,
    completedHours,
  };
}

export function computeGroupedProgress(
  items: AiSubtopic[],
  state: AiStoreState,
  keyFn: (s: AiSubtopic) => string
): { key: string; summary: ProgressSummary }[] {
  const buckets = new Map<string, AiSubtopic[]>();
  for (const item of items) {
    const k = keyFn(item);
    const list = buckets.get(k);
    if (list) list.push(item);
    else buckets.set(k, [item]);
  }
  return Array.from(buckets.entries()).map(([key, list]) => ({
    key,
    summary: summarizeSubtopics(list, state),
  }));
}

export function getUnmetPrerequisites(
  subtopic: AiSubtopic,
  byId: Map<string, AiSubtopic>,
  state: AiStoreState
): AiSubtopic[] {
  const unmet: AiSubtopic[] = [];
  for (const pid of subtopic.prerequisiteIds) {
    const prereq = byId.get(pid);
    if (!prereq) continue;
    const st = getEntry(state, pid).status;
    if (st !== 'completed' && st !== 'skipped') {
      unmet.push(prereq);
    }
  }
  return unmet;
}

export function getNextRecommendedTask(
  items: AiSubtopic[],
  state: AiStoreState
): { task: AiSubtopic | null; reason: string } {
  const byId = new Map(items.map(s => [s.id, s]));

  // 1) In-progress Core tasks whose prereqs are satisfied
  const inProgressReady = items.find(item => {
    const st = getEntry(state, item.id).status;
    return (
      st === 'in_progress' &&
      item.priority === 'Core' &&
      getUnmetPrerequisites(item, byId, state).length === 0
    );
  });
  if (inProgressReady) {
    return { task: inProgressReady, reason: 'Resume in-progress Core topic' };
  }

  // 2) First incomplete Core task whose prereqs are completed or skipped
  const nextCore = items.find(item => {
    const st = getEntry(state, item.id).status;
    return (
      st === 'not_started' &&
      item.priority === 'Core' &&
      getUnmetPrerequisites(item, byId, state).length === 0
    );
  });
  if (nextCore) {
    return { task: nextCore, reason: 'Next ready Core topic (all prerequisites satisfied)' };
  }

  // 3) Fallback: any incomplete non-Core task whose prereqs are satisfied
  const nextAny = items.find(item => {
    const st = getEntry(state, item.id).status;
    return (
      (st === 'not_started' || st === 'in_progress') &&
      getUnmetPrerequisites(item, byId, state).length === 0
    );
  });
  if (nextAny) {
    return { task: nextAny, reason: 'All ready Core topics done — suggested depth topic' };
  }

  return {
    task: null,
    reason: 'Every eligible topic is completed or skipped.',
  };
}

export type SubtopicFilters = {
  query: string;
  phase: string;
  level: string;
  priority: string;
  status: string;
  topic: string;
  resourceType: string;
};

export function filterAiSubtopics(
  items: AiSubtopic[],
  state: AiStoreState,
  filters: SubtopicFilters
): AiSubtopic[] {
  const q = filters.query.trim().toLowerCase();
  return items.filter(item => {
    const entry = getEntry(state, item.id);
    if (filters.phase !== 'All' && item.phase !== filters.phase) return false;
    if (filters.level !== 'All' && item.level !== filters.level) return false;
    if (filters.priority !== 'All' && item.priority !== filters.priority) return false;
    if (filters.status !== 'All' && entry.status !== filters.status) return false;
    if (filters.topic !== 'All' && item.topic !== filters.topic) return false;

    const allRes: AiResourceLink[] = [...item.resources, ...entry.customResources];
    const allPapers: AiPaperRef[] = [...item.papers, ...entry.customPapers];

    if (filters.resourceType !== 'All') {
      const hasResType =
        filters.resourceType === 'Paper'
          ? allPapers.length > 0 || allRes.some(r => r.type === 'Paper')
          : allRes.some(r => r.type === filters.resourceType);
      if (!hasResType) return false;
    }

    if (!q) return true;
    const hay = [
      item.phase,
      item.level,
      item.module,
      item.topic,
      item.subtopic,
      item.outcome,
      item.task,
      entry.notes,
      ...allRes.map(r => `${r.label} ${r.url}`),
      ...allPapers.map(p => `${p.citation} ${p.url}`),
    ]
      .join(' ')
      .toLowerCase();
    return hay.includes(q);
  });
}

export function filterAiPapers(
  papers: AiPaperItem[],
  query: string,
  level: string,
  topic: string
): AiPaperItem[] {
  const q = query.trim().toLowerCase();
  return papers.filter(p => {
    if (level !== 'All' && !p.levels.includes(level)) return false;
    if (topic !== 'All' && !p.topics.includes(topic) && !p.whyRead.toLowerCase().includes(topic.toLowerCase())) {
      return false;
    }
    if (!q) return true;
    return `${p.title} ${p.authorsYear} ${p.whyRead} ${p.topics.join(' ')} ${p.levels.join(' ')}`
      .toLowerCase()
      .includes(q);
  });
}

export function filterAiResources(
  resources: AiResourceItem[],
  query: string,
  topicTag: string,
  resourceType: string
): AiResourceItem[] {
  const q = query.trim().toLowerCase();
  return resources.filter(r => {
    if (topicTag !== 'All' && !r.topicTags.includes(topicTag)) return false;
    if (resourceType !== 'All' && r.type !== resourceType) return false;
    if (!q) return true;
    return `${r.provider} ${r.resource} ${r.bestFor} ${r.use} ${r.type} ${r.topicTags.join(' ')}`
      .toLowerCase()
      .includes(q);
  });
}

export function exportAiProgressJson(state: AiStoreState): string {
  return JSON.stringify(state, null, 2);
}

export function parseAndValidateImportJson(
  raw: string
): { ok: true; state: AiStoreState } | { ok: false; error: string } {
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== 'object') {
      return { ok: false, error: 'Import file must be a JSON object.' };
    }
    const obj = data as Record<string, unknown>;
    if (obj.version !== undefined && obj.version !== 1) {
      return { ok: false, error: `Unsupported progress format version: ${String(obj.version)}.` };
    }
    const subtopics: AiStoreState['subtopics'] = {};
    if (obj.subtopics && typeof obj.subtopics === 'object') {
      for (const [id, rawEntry] of Object.entries(obj.subtopics as Record<string, unknown>)) {
        if (!rawEntry || typeof rawEntry !== 'object') continue;
        const e = rawEntry as Record<string, unknown>;
        const customResources: AiResourceLink[] = Array.isArray(e.customResources)
          ? e.customResources
              .filter(
                (r): r is AiResourceLink =>
                  !!r &&
                  typeof r === 'object' &&
                  typeof (r as AiResourceLink).url === 'string' &&
                  isSafeHttpUrl((r as AiResourceLink).url)
              )
              .map(r => ({
                label: typeof r.label === 'string' && r.label.trim() ? r.label.trim() : r.url,
                url: r.url.trim(),
                type: r.type || 'Custom',
              }))
          : [];
        const customPapers: AiPaperRef[] = Array.isArray(e.customPapers)
          ? e.customPapers
              .filter(
                (p): p is AiPaperRef =>
                  !!p &&
                  typeof p === 'object' &&
                  typeof (p as AiPaperRef).url === 'string' &&
                  isSafeHttpUrl((p as AiPaperRef).url)
              )
              .map(p => ({
                citation:
                  typeof p.citation === 'string' && p.citation.trim() ? p.citation.trim() : p.url,
                url: p.url.trim(),
              }))
          : [];
        subtopics[id] = {
          status: isValidStatus(e.status) ? e.status : 'not_started',
          confidence:
            typeof e.confidence === 'number' && e.confidence >= 0 && e.confidence <= 5
              ? Math.round(e.confidence)
              : 0,
          notes: typeof e.notes === 'string' ? e.notes : '',
          lastStudied: typeof e.lastStudied === 'string' ? e.lastStudied : null,
          effortHours:
            typeof e.effortHours === 'number' && e.effortHours > 0 ? e.effortHours : null,
          customResources,
          customPapers,
        };
      }
    }
    const projects: AiStoreState['projects'] = {};
    if (obj.projects && typeof obj.projects === 'object') {
      for (const [id, st] of Object.entries(obj.projects as Record<string, unknown>)) {
        if (isValidStatus(st)) {
          projects[id] = st;
        }
      }
    }
    return { ok: true, state: { version: 1, subtopics, projects } };
  } catch {
    return { ok: false, error: 'Invalid JSON file. Could not parse progress.' };
  }
}

function escapeCsv(val: string | number | null): string {
  const s = val === null ? '' : String(val);
  if (s.includes('"') || s.includes(',') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function exportAiProgressCsv(items: AiSubtopic[], state: AiStoreState): string {
  const header = [
    'ID',
    'Phase',
    'Level',
    'Module',
    'Topic',
    'Subtopic',
    'Priority',
    'Status',
    'Confidence',
    'EffortHours',
    'LastStudied',
    'Notes',
  ].join(',');
  const rows = items.map(item => {
    const e = getEntry(state, item.id);
    return [
      item.id,
      item.phase,
      item.level,
      item.module,
      item.topic,
      item.subtopic,
      item.priority,
      e.status,
      e.confidence,
      e.effortHours ?? item.defaultEffortHours,
      e.lastStudied ?? '',
      e.notes,
    ]
      .map(escapeCsv)
      .join(',');
  });
  return [header, ...rows].join('\n');
}

export const AI_STATUS_LABELS: Record<AiStatus, string> = {
  not_started: 'Not started',
  in_progress: 'In progress',
  completed: 'Completed',
  skipped: 'Skipped',
};

export const AI_PRIORITY_BADGE: Record<AiPriority, string> = {
  Core: 'core',
  'Optional depth': 'optional',
  Advanced: 'advanced',
};
