export type Difficulty = 'Easy' | 'Medium' | 'Hard';
export type Status = 'todo' | 'doing' | 'done';
export type ProgressRecord = { status: Status; note: string };
export type RecordMap = Record<string, ProgressRecord>;

export type Problem = {
  id: string;
  title: string;
  difficulty: Difficulty;
  platform: 'LeetCode' | 'GFG' | 'Codeforces' | 'Java Streams';
  url: string;
};

export type Pattern = {
  id: string;
  name: string;
  group: string;
  description: string;
  problems: Problem[];
};

export type StreamSource = 'LeetCode' | 'GFG Classic' | 'Custom Business';

export type StreamQuestion = {
  id: string;
  number?: number;
  title: string;
  difficulty: Difficulty;
  topic: string;
  source: StreamSource;
  url?: string;
  urlNote?: string;
  unverified?: boolean;
  statement: string;
  operations: string[];
  sampleInput: string;
  sampleOutput: string;
  hint: string;
  solution: string;
  timeComplexity: string;
  spaceComplexity: string;
  hybrid?: boolean;
  hybridReason?: string;
};

export type StreamConcept = {
  id: string;
  title: string;
  summary: string;
  quizQuestion: string;
  quizAnswer: string;
};

export type ReferenceLink = {
  id: string;
  title: string;
  url: string;
  description: string;
  tag: string;
};

export type LldConcept = {
  id: string;
  order: number;
  topic: string;
  title: string;
  summary: string;
  exampleTitle: string;
  javaExample: string;
  interviewQuestions: string[];
  whenNotToUse: string;
};

export type LldProblem = {
  id: string;
  title: string;
  difficulty: Difficulty;
  topic: string;
  patterns: string[];
  requirements: string[];
  followUps: string[];
  hint: string;
  solution: string;
};
