'use client';

import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock3,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Search,
} from 'lucide-react';
import {
  lldAnswerTemplate,
  lldConcepts,
  lldProblems,
  lldResources,
  lldTopics,
} from '../data/lld';
import type { RecordMap, Status } from '../data/types';

type LldSheetProps = {
  records: RecordMap;
  onCycle: (id: string) => void;
  onOpenNote: (id: string) => void;
};

const statusLabel: Record<string, Status> = {
  Todo: 'todo',
  Revise: 'doing',
  Solved: 'done',
};

export function LldSheet({ records, onCycle, onOpenNote }: LldSheetProps) {
  const [tab, setTab] = useState<'concepts' | 'material' | 'problems'>('problems');
  const [conceptQuery, setConceptQuery] = useState('');

  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [topic, setTopic] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [shownHints, setShownHints] = useState<Record<string, boolean>>({});
  const [shownSolutions, setShownSolutions] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const doneCount = lldProblems.filter(p => records[p.id]?.status === 'done').length;
  const pct = Math.round((doneCount / lldProblems.length) * 100);

  const filteredConcepts = useMemo(() => {
    const qLower = conceptQuery.trim().toLowerCase();
    if (!qLower) return lldConcepts;
    return lldConcepts.filter(c =>
      `${c.topic} ${c.title} ${c.summary} ${c.whenNotToUse}`.toLowerCase().includes(qLower)
    );
  }, [conceptQuery]);

  const filteredProblems = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return lldProblems.filter(item => {
      if (difficulty !== 'All' && item.difficulty !== difficulty) return false;
      if (topic !== 'All' && item.topic !== topic) return false;
      if (statusFilter !== 'All') {
        const cur = records[item.id]?.status || 'todo';
        if (cur !== statusLabel[statusFilter]) return false;
      }
      if (!qLower) return true;
      return `${item.title} ${item.topic} ${item.patterns.join(' ')} ${item.requirements.join(' ')}`
        .toLowerCase()
        .includes(qLower);
    });
  }, [query, difficulty, topic, statusFilter, records]);

  const toggle = (setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>, id: string) => {
    setter(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const copyCode = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedId(id);
      setTimeout(() => setCopiedId(prev => (prev === id ? null : prev)), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section className="detail-panel sheet-panel">
      <div className="detail-top">
        <div>
          <div className="eyebrow">LOW-LEVEL DESIGN · PRACTICE SHEET</div>
          <h2>LLD Practice</h2>
          <p>Core OO design concepts, curated references, and 18 classic machine-coding problems.</p>
        </div>
        <div className="detail-count">
          <strong>
            {doneCount}
            <span>/{lldProblems.length}</span>
          </strong>
          <small>COMPLETED</small>
        </div>
      </div>

      <div className="detail-progress">
        <div style={{ width: `${pct}%` }} />
      </div>

      <div className="tab-bar" role="tablist" aria-label="LLD sections">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'concepts'}
          className={`tab-btn ${tab === 'concepts' ? 'active' : ''}`}
          onClick={() => setTab('concepts')}
        >
          Concepts <span>{lldConcepts.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'material'}
          className={`tab-btn ${tab === 'material' ? 'active' : ''}`}
          onClick={() => setTab('material')}
        >
          Learning Material <span>{lldResources.length}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'problems'}
          className={`tab-btn ${tab === 'problems' ? 'active' : ''}`}
          onClick={() => setTab('problems')}
        >
          Practice Problems <span>{lldProblems.length}</span>
        </button>
      </div>

      {tab === 'concepts' && (
        <>
          <div className="filter-bar">
            <div className="search compact-search">
              <Search size={15} />
              <input
                value={conceptQuery}
                onChange={e => setConceptQuery(e.target.value)}
                placeholder="Search concepts, patterns, SOLID, concurrency..."
              />
            </div>
          </div>

          <div className="concept-stack">
            {filteredConcepts.map(c => (
              <article className="concept-card full-concept" key={c.id}>
                <div className="concept-head">
                  <span className="pattern-index">{String(c.order).padStart(2, '0')}</span>
                  <div>
                    <span className="mini-label">{c.topic.toUpperCase()}</span>
                    <h3>{c.title}</h3>
                  </div>
                </div>
                <p className="concept-summary">{c.summary}</p>

                <div className="code-block">
                  <div className="code-head">
                    <span>{c.exampleTitle.toUpperCase()}</span>
                    <button type="button" onClick={() => copyCode(c.id, c.javaExample)}>
                      <Copy size={12} /> {copiedId === c.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre>
                    <code>{c.javaExample}</code>
                  </pre>
                </div>

                <div className="concept-split">
                  <div className="mini-panel">
                    <div className="mini-panel-title">
                      <HelpCircle size={13} /> Common interview questions
                    </div>
                    <ul>
                      {c.interviewQuestions.map(q => (
                        <li key={q}>{q}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="callout warning-callout compact-callout">
                    <AlertTriangle size={15} />
                    <div>
                      <b>When NOT to use it</b>
                      <p>{c.whenNotToUse}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
            {filteredConcepts.length === 0 && (
              <div className="empty">No concepts match that search.</div>
            )}
          </div>
        </>
      )}

      {tab === 'material' && (
        <div className="material-section">
          <div className="resource-grid">
            {lldResources.map(res => (
              <a
                key={res.id}
                href={res.url}
                target="_blank"
                rel="noreferrer"
                className="resource-card"
              >
                <div className="resource-head">
                  <span className="op-chip">{res.tag}</span>
                  <ExternalLink size={14} />
                </div>
                <h3>{res.title}</h3>
                <p>{res.description}</p>
                <span className="resource-url">{res.url}</span>
              </a>
            ))}
          </div>

          <div className="template-card">
            <div className="mini-panel-title">
              <BookOpen size={14} /> 6-Step Interview Answer Template
            </div>
            <div className="template-grid">
              {lldAnswerTemplate.map(s => (
                <div className="template-step" key={s.step}>
                  <span className="pattern-index">{String(s.step).padStart(2, '0')}</span>
                  <div>
                    <b>{s.title}</b>
                    <p>{s.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'problems' && (
        <>
          <div className="filter-bar">
            <div className="search compact-search">
              <Search size={15} />
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search problem, pattern, requirement..."
              />
            </div>
            <select value={difficulty} onChange={e => setDifficulty(e.target.value)} aria-label="Filter by difficulty">
              <option value="All">All levels</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <select value={topic} onChange={e => setTopic(e.target.value)} aria-label="Filter by topic">
              {lldTopics.map(t => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All topics' : t}
                </option>
              ))}
            </select>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} aria-label="Filter by status">
              <option value="All">All status</option>
              <option value="Todo">Todo</option>
              <option value="Revise">Revise</option>
              <option value="Solved">Solved</option>
            </select>
          </div>

          <div className="problem-toolbar">
            <b>
              Showing <span>({filteredProblems.length} of {lldProblems.length})</span>
            </b>
            <span className="toolbar-note">Hints and solutions start hidden</span>
          </div>

          <div className="card-list">
            {filteredProblems.map(item => {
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
                        <b>{item.title}</b>
                      </div>
                      <div className="problem-meta wrap-meta">
                        <span>{item.topic}</span>
                        <span>· {item.patterns.join(', ')}</span>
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
                      <div className="chip-row">
                        {item.patterns.map(pat => (
                          <span className="op-chip" key={pat}>
                            {pat}
                          </span>
                        ))}
                      </div>

                      <div className="concept-split">
                        <div className="mini-panel">
                          <div className="mini-panel-title">Requirements</div>
                          <ul>
                            {item.requirements.map(req => (
                              <li key={req}>{req}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="mini-panel">
                          <div className="mini-panel-title">Follow-up questions</div>
                          <ul>
                            {item.followUps.map(fu => (
                              <li key={fu}>{fu}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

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
                            <span>JAVA DESIGN SKETCH</span>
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
            {filteredProblems.length === 0 && (
              <div className="empty">No LLD problems match the active filters.</div>
            )}
          </div>
        </>
      )}

      <div className="legend">
        <span><i className="legend-dot todo" /> Todo</span>
        <span><i className="legend-dot doing" /> Revise</span>
        <span><i className="legend-dot done" /> Solved</span>
      </div>
    </section>
  );
}
