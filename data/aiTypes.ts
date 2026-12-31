export type AiStatus = 'not_started' | 'in_progress' | 'completed' | 'skipped';
export type AiPriority = 'Core' | 'Optional depth' | 'Advanced';

export type AiResourceType =
  | 'Docs'
  | 'Course'
  | 'Video'
  | 'Book'
  | 'Guide'
  | 'Paper'
  | 'Repo'
  | 'Roadmap'
  | 'Custom';

export type AiResourceLink = {
  label: string;
  url: string;
  type: AiResourceType;
};

export type AiPaperRef = {
  citation: string;
  url: string;
};

export type AiSubtopic = {
  id: string;
  workbookRow: number;
  phase: string;
  level: string;
  module: string;
  topic: string;
  subtopic: string;
  outcome: string;
  resources: AiResourceLink[];
  papers: AiPaperRef[];
  task: string;
  priority: AiPriority;
  defaultEffortHours: number;
  prerequisiteIds: string[];
};

export type AiResourceItem = {
  id: string;
  workbookRow: number;
  provider: string;
  resource: string;
  url: string;
  bestFor: string;
  use: string;
  type: AiResourceType;
  topicTags: string[];
};

export type AiPaperItem = {
  id: string;
  workbookRow: number;
  authorsYear: string;
  title: string;
  url: string;
  whyRead: string;
  levels: string[];
  topics: string[];
};

export type AiProjectItem = {
  id: string;
  workbookRow: number;
  code: string;
  name: string;
  scope: string;
  roadmapLevels: string;
  priority: AiPriority;
};

export type AiProgressEntry = {
  status: AiStatus;
  confidence: number; // 0 = unset, 1-5 = rated
  notes: string;
  lastStudied: string | null; // YYYY-MM-DD
  effortHours: number | null; // user override for defaultEffortHours
  customResources: AiResourceLink[];
  customPapers: AiPaperRef[];
};

export type AiProgressMap = Record<string, AiProgressEntry>;
export type AiProjectStatusMap = Record<string, AiStatus>;

export type AiStoreState = {
  version: 1;
  subtopics: AiProgressMap;
  projects: AiProjectStatusMap;
};
