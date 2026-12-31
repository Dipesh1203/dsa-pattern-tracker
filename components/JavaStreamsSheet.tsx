'use client';

import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock3,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Lightbulb,
  Search,
  AlertTriangle,
  BookOpen,
} from 'lucide-react';
import {
  streamConcepts,
  streamQuestions,
  streamReferences,
  streamTopics,
} from '../data/javaStreams';
import type { RecordMap, Status } from '../data/types';

type JavaStreamsSheetProps = {
  records: RecordMap;
  onCycle: (id: string) => void;
  onOpenNote: (id: string) => void;
};

const statusLabel: Record<string, Status> = {
  Todo: 'todo',
  Revise: 'doing',
  Solved: 'done',
};

export function JavaStreamsSheet({ records, onCycle, onOpenNote }: JavaStreamsSheetProps) {
  const [tab, setTab] = useState<'questions' | 'concepts'>('questions');
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [topic, setTopic] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [hybridOnly, setHybridOnly] = useState(false);

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});
  const [shownSolutions, setShownSolutions] = useState<Record<string, boolean>>({});
  const [shownAnswers, setShownAnswers] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const doneCount = streamQuestions.filter(q => records[q.id]?.status === 'done').length;
  const pct = Math.round((doneCount / streamQuestions.length) * 100);

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return streamQuestions.filter(item => {
      if (difficulty !== 'All' && item.difficulty !== difficulty) return false;
      if (topic !== 'All' && item.topic !== topic) return false;
      if (sourceFilter !== 'All' && item.source !== sourceFilter) return false;
      if (hybridOnly && !item.hybrid) return false;
      if (statusFilter !== 'All') {
        const cur = records[item.id]?.status || 'todo';
        if (cur !== statusLabel[statusFilter]) return false;
      }
      if (!qLower) return true;
      const haystack = `${item.number ?? ''} ${item.title} ${item.topic} ${item.source} ${item.operations.join(' ')} ${item.statement}`.toLowerCase();
      return haystack.includes(qLower);
    });
  }, [query, difficulty, topic, sourceFilter, hybridOnly, statusFilter, records]);

  const toggle = (setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>, id: string) => {
    setter(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(prev => (prev === id ? null : prev)), 1500);
    } catch {
      // Clipboard unavailable in restricted browser contexts
    }
  };

  return (
    <section className="detail-panel sheet-panel">
      <div className="detail-top">
        <div>
          <div className="eyebrow">JAVA STREAM API · PRACTICE SHEET</div>
          <h2>Stream API Questions &amp; Patterns</h2>
          <p>
            From basic filtering and grouping to business-data collectors and parallel-stream pitfalls.
          </p>
        </div>
        <div className="detail-count">
          <strong>
            {doneCount}
            <span>/{streamQuestions.length}</span>
          </strong>
          <small>COMPLETED</small>
        </div>
      </div>

      <div className="detail-progress">
        <div style={{ width: `${pct}%` }} />
      </div>

      <div className="ref-strip">
        <div className="ref-strip-label">
          <BookOpen size={13} /> OFFICIAL REFERENCES
        </div>
        <div className="ref-strip-links">
          {streamReferences.map(ref => (
            <a key={ref.id} href={ref.url} target="_blank" rel="noreferrer" className="ref-chip">
              <span>{ref.title}</span>
              <ExternalLink size={11} />
            </a>
          ))}
        </div>
      </div>

      <div className="tab-bar" role="tablist" aria-label="Java Stream sections">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'questions'}
          className={`tab-btn ${tab === 'questions' ? 'active' : ''}`}
          onClick={() => setTab('questions')}
        >
          Practice Questions <span>{streamQuestions.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'concepts'}
          className={`tab-btn ${tab === 'concepts' ? 'active' : ''}`}
          onClick={() => setTab('concepts')}
        >
          Concepts Quiz <span>{streamConcepts.length}</span>
        </button>
      </div>

      {tab === 'questions' && (
        <>
          <div className="filter-bar">
            <div className="search compact-search">
              <Search size={15} />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search title, op, topic..."
              />
            </div>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)} aria-label="Filter by difficulty">
              <option value="All">All levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <select value={topic} onChange={e => setTopic(e.target.value)} aria-label="Filter by topic">
              {streamTopics.map(t => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All topics' : t}
                </option>
              ))}
            </select>
            <select value={sourceFilter} onChange={e => setSourceFilter(e.target.value)} aria-label="Filter by source">
              <option value="All">All sources</option>
              <option value="LeetCode">LeetCode</option>
              <option value="GFG Classic">GFG Classic</option>
              <option value="Custom Business">Custom Business</option>
            </select>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} aria-label="Filter by status">
              <option value="All">All status</option>
              <option value="Todo">Todo</option>
              <option value="Revise">Revise</option>
              <option value="Solved">Solved</option>
            </select>
            <button
              type="button"
              className={`chip-toggle ${hybridOnly ? 'active' : ''}`}
              onClick={() => setHybridOnly(v => !v)}
            >
              Hybrid only
            </button>
          </div>

          <div className="problem-toolbar">
            <b>
              Showing <span>({filtered.length} of {streamQuestions.length})</span>
            </b>
            <span className="toolbar-note">Click a question to view sample I/O, hint, and solution</span>
          </div>

          <div className="card-list">
            {filtered.map(item => {
              const status: Status = records[item.id]?.status || 'todo';
              const isOpen = !!expanded[item.id];
              const showHint = !!shownHints[item.id];
              const showSol = !!shownSolutions[item.id];

              return (
                <article className={`practice-card ${isOpen ? 'open' : ''}`} key={item.id}>
                  <div className="practice-row">
                    <button
                      type="button"
                      title="Change status"
                      className={`status-btn ${status}`}
                      onClick={() => onCycle(item.id)}
                    >
                      {status === 'done' ? <Check size={15} /> : status === 'doing' ? <Clock3 size={15} /> : <Circle size={15} />}
                    </button>

                    <button
                      type="button"
                      className="practice-main"
                      onClick={() => toggle(setExpanded, item.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="practice-title-line">
                        {item.number ? <span className="num-tag">#{item.number}</span> : null}
                        <b>{item.title}</b>
                        {item.hybrid && <span className="badge hybrid">Hybrid</span>}
                        {item.unverified && <span className="badge unverified">Link unverified</span>}
                      </div>
                      <div className="problem-meta wrap-meta">
                        <span>{item.source}</span>
                        <span>· {item.topic}</span>
                        {records[item.id]?.note && <span className="has-note">· NOTE ADDED</span>}
                      </div>
                    </button>

                    <div className="practice-right">
                      <span className={`difficulty ${item.difficulty.toLowerCase()}`}>{item.difficulty}</span>
                      <button
                        type="button"
                        className="note-btn"
                        onClick={() => onOpenNote(item.id)}
                      >
                        {records[item.id]?.note ? 'Edit note' : 'Add note'}
                      </button>
                      <button
                        type="button"
                        className="expand-btn"
                        onClick={() => toggle(setExpanded, item.id)}
                        aria-label={isOpen ? 'Collapse details' : 'Expand details'}
                      >
                        {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="practice-body">
                      <p className="statement-text">{item.statement}</p>

                      <div className="meta-row">
                        {item.url ? (
                          <a href={item.url} target="_blank" rel="noreferrer" className="ext-link-pill">
                            Open on {item.source} <ExternalLink size={11} />
                          </a>
                        ) : (
                          <span className="unverified-note">
                            <AlertTriangle size={12} /> {item.urlNote || 'Direct external URL not verified.'}
                          </span>
                        )}
                        {item.url && item.urlNote && (
                          <span className="muted-caption">{item.urlNote}</span>
                        )}
                      </div>

                      <div className="chip-row">
                        {item.operations.map(op => (
                          <span className="op-chip" key={op}>
                            {op}
                          </span>
                        ))}
                      </div>

                      <div className="io-grid">
                        <div className="io-box">
                          <span className="mini-label">SAMPLE INPUT</span>
                          <code>{item.sampleInput}</code>
                        </div>
                        <div className="io-box">
                          <span className="mini-label">SAMPLE OUTPUT</span>
                          <code>{item.sampleOutput}</code>
                        </div>
                      </div>

                      <div className="complexity-row">
                        <span>
                          <b>Time:</b> <code>{item.timeComplexity}</code>
                        </span>
                        <span>
                          <b>Space:</b> <code>{item.spaceComplexity}</code>
                        </span>
                      </div>

                      {item.hybrid && item.hybridReason && (
                        <div className="callout warning-callout">
                          <AlertTriangle size={15} />
                          <div>
                            <b>Why this is marked hybrid</b>
                            <p>{item.hybridReason}</p>
                          </div>
                        </div>
                      )}

                      <div className="reveal-controls">
                        <button
                          type="button"
                          className={`reveal-btn ${showHint ? 'active' : ''}`}
                          onClick={() => toggle(setShownHints, item.id)}
                        >
                          <Lightbulb size={13} />
                          {showHint ? 'Hide hint' : 'Show hint'}
                        </button>
                        <button
                          type="button"
                          className={`reveal-btn ${showSol ? 'active' : ''}`}
                          onClick={() => toggle(setShownSolutions, item.id)}
                        >
                          {showSol ? <EyeOff size={13} /> : <Eye size={13} />}
                          {showSol ? 'Hide solution' : 'Show solution'}
                        </button>
                      </div>

                      {showHint && (
                        <div className="callout hint-callout">
                          <Lightbulb size={14} />
                          <p>{item.hint}</p>
                        </div>
                      )}

                      {showSol && (
                        <div className="code-block">
                          <div className="code-head">
                            <span>JAVA 21 SOLUTION</span>
                            <button type="button" onClick={() => copyCode(item.id, item.solution)}>
                              <Copy size={12} /> {copiedId === item.id ? 'Copied' : 'Copy'}
                            </button>
                          </div>
                          <pre>
                            <code>{item.solution}</code>
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
            {filtered.length === 0 && (
              <div className="empty">No Java Stream questions match the active filters.</div>
            )}
          </div>
        </>
      )}

      {tab === 'concepts' && (
        <div className="concept-grid">
          {streamConcepts.map((c, idx) => {
            const answerOpen = !!shownAnswers[c.id];
            return (
              <article className="concept-card" key={c.id}>
                <div className="concept-head">
                  <span className="pattern-index">{String(idx + 1).padStart(2, '0')}</span>
                  <h3>{c.title}</h3>
                </div>
                <p className="concept-summary">{c.summary}</p>
                <div className="quiz-box">
                  <span className="mini-label">QUICK CHECK</span>
                  <p>{c.quizQuestion}</p>
                  <button
                    type="button"
                    className={`reveal-btn ${answerOpen ? 'active' : ''}`}
                    onClick={() => toggle(setShownAnswers, c.id)}
                  >
                    {answerOpen ? <EyeOff size={13} /> : <Eye size={13} />}
                    {answerOpen ? 'Hide answer' : 'Reveal answer'}
                  </button>
                  {answerOpen && <div className="quiz-answer">{c.quizAnswer}</div>}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <div className="legend">
        <span><i className="legend-dot todo" /> Todo</span>
        <span><i className="legend-dot doing" /> Revise</span>
        <span><i className="legend-dot done" /> Solved</span>
      </div>
    </section>
  );
}
