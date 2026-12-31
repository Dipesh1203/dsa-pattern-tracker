'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Check,
  Clock3,
  Circle,
  Target,
  Flame,
  ListChecks,
  ExternalLink,
  ChevronRight,
  Layers,
  Code2,
  Cpu,
} from 'lucide-react';
import { dsaGroups, dsaPatterns } from '../data/dsaPatterns';
import { streamQuestions } from '../data/javaStreams';
import { lldProblems } from '../data/lld';
import { aiProjects, aiSubtopics } from '../data/aiEngineering';
import type { AiStoreState } from '../data/aiTypes';
import type { RecordMap, Status } from '../data/types';
import {
  createEmptyAiState,
  getProjectStatus,
  loadAiState,
  saveAiState,
  summarizeSubtopics,
} from '../lib/aiProgressRepo';
import { JavaStreamsSheet } from '../components/JavaStreamsSheet';
import { LldSheet } from '../components/LldSheet';
import { AiEngineeringSheet } from '../components/AiEngineeringSheet';
import { NoteModal } from '../components/NoteModal';

type Section = 'dsa' | 'streams' | 'lld' | 'ai';

export default function Home() {
  const [records, setRecords] = useState<RecordMap>({});
  const [aiState, setAiState] = useState<AiStoreState>(createEmptyAiState);
  const [aiStorageError, setAiStorageError] = useState<string | null>(null);
  const [section, setSection] = useState<Section>('dsa');
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All');
  const [selected, setSelected] = useState('arrays');
  const [filter, setFilter] = useState('All');
  const [showNotes, setShowNotes] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('patternlab-progress');
      if (raw) setRecords(JSON.parse(raw));
    } catch {
      // Ignore malformed localStorage state
    }
    const loadedAi = loadAiState();
    setAiState(loadedAi.state);
    setAiStorageError(loadedAi.error);
  }, []);

  const save = (next: RecordMap) => {
    setRecords(next);
    localStorage.setItem('patternlab-progress', JSON.stringify(next));
  };

  const handleAiStateChange = (next: AiStoreState) => {
    setAiState(next);
    const err = saveAiState(next);
    setAiStorageError(err);
  };

  const allDsa = useMemo(() => dsaPatterns.flatMap(x => x.problems), []);
  const allTrackableIds = useMemo(
    () => [
      ...allDsa.map(x => ({ id: x.id, title: x.title })),
      ...streamQuestions.map(x => ({ id: x.id, title: x.title })),
      ...lldProblems.map(x => ({ id: x.id, title: x.title })),
    ],
    [allDsa]
  );

  const aiSummary = useMemo(() => summarizeSubtopics(aiSubtopics, aiState), [aiState]);
  const aiProjCompleted = useMemo(
    () => aiProjects.filter(p => getProjectStatus(aiState, p.id) === 'completed').length,
    [aiState]
  );
  const aiProjInProgress = useMemo(
    () => aiProjects.filter(p => getProjectStatus(aiState, p.id) === 'in_progress').length,
    [aiState]
  );

  const totalItems = allTrackableIds.length + aiSummary.total + aiProjects.length;
  const done =
    allTrackableIds.filter(x => records[x.id]?.status === 'done').length +
    aiSummary.completed +
    aiProjCompleted;
  const doing =
    allTrackableIds.filter(x => records[x.id]?.status === 'doing').length +
    aiSummary.inProgress +
    aiProjInProgress;
  const pct = totalItems ? Math.round((done / totalItems) * 100) : 0;

  const visible = useMemo(
    () =>
      dsaPatterns.filter(
        x =>
          (group === 'All' || x.group === group) &&
          `${x.name} ${x.description} ${x.problems.map(y => y.title).join(' ')}`
            .toLowerCase()
            .includes(query.toLowerCase())
      ),
    [group, query]
  );

  const active = dsaPatterns.find(x => x.id === selected) || dsaPatterns[0];
  const shown = active.problems.filter(
    x => filter === 'All' || (records[x.id]?.status || 'todo') === filter.toLowerCase()
  );

  const cycle = (id: string) => {
    const current = records[id]?.status || 'todo';
    const next: Status = current === 'todo' ? 'doing' : current === 'doing' ? 'done' : 'todo';
    save({ ...records, [id]: { status: next, note: records[id]?.note || '' } });
  };

  const setNote = (id: string, note: string) => {
    save({ ...records, [id]: { status: records[id]?.status || 'todo', note } });
  };

  const activeNoteTitle = showNotes
    ? allTrackableIds.find(x => x.id === showNotes)?.title || 'Note'
    : '';

  const headerTitle =
    section === 'dsa'
      ? { eyebrow: 'YOUR INTERVIEW PREP HQ', title: 'Master the patterns', sub: 'A structured path from fundamentals to advanced problem solving.', chip: 'PATTERN-BASED PRACTICE' }
      : section === 'streams'
        ? { eyebrow: 'FUNCTIONAL JAVA PRACTICE', title: 'Java Stream API', sub: 'Curated LeetCode, classic, and business-data exercises with hidden hints and solutions.', chip: `${streamQuestions.length} EXERCISES` }
        : section === 'lld'
          ? { eyebrow: 'OBJECT-ORIENTED DESIGN', title: 'LLD Practice', sub: 'Core concepts, curated material, and 18 classic low-level design problems.', chip: `${lldProblems.length} PROBLEMS` }
          : { eyebrow: 'CAMPUSX L0–L15 ROADMAP', title: 'AI Engineering Mastery', sub: '91 subtopics, 14 projects, 36 research papers, and 32 free resources in one workspace.', chip: `${aiSubtopics.length} SUBTOPICS` };

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brandmark">P</div>
          <div>
            <b>patternlab</b>
            <span>INTERVIEW WORKSPACE</span>
          </div>
        </div>

        <div className="side-label">PRACTICE SHEETS</div>
        <button
          type="button"
          className={`navitem ${section === 'dsa' && group === 'All' ? 'active' : ''}`}
          onClick={() => {
            setSection('dsa');
            setGroup('All');
          }}
        >
          <ListChecks size={17} /> All DSA patterns <span>{dsaPatterns.length}</span>
        </button>
        <button
          type="button"
          className={`navitem ${section === 'streams' ? 'active' : ''}`}
          onClick={() => setSection('streams')}
        >
          <Code2 size={17} /> Java Stream API <span>{streamQuestions.length}</span>
        </button>
        <button
          type="button"
          className={`navitem ${section === 'lld' ? 'active' : ''}`}
          onClick={() => setSection('lld')}
        >
          <Layers size={17} /> LLD Practice <span>{lldProblems.length}</span>
        </button>
        <button
          type="button"
          className={`navitem ${section === 'ai' ? 'active' : ''}`}
          onClick={() => setSection('ai')}
        >
          <Cpu size={17} /> AI Engineering Mastery <span>{aiSubtopics.length}</span>
        </button>

        <div className="side-label spaced">DSA CATEGORIES</div>
        {dsaGroups.slice(1).map(g => (
          <button
            type="button"
            key={g}
            className={`navitem ${section === 'dsa' && group === g ? 'active' : ''}`}
            onClick={() => {
              setSection('dsa');
              setGroup(g);
            }}
          >
            <span className="dot" />
            {g}
            <ChevronRight size={14} />
          </button>
        ))}

        <div className="side-bottom">
          <div className="mini-label">YOUR FOCUS</div>
          <b>Consistency beats intensity.</b>
          <p>One pattern at a time. Understand the technique, then build speed.</p>
        </div>
      </aside>

      <section className="main">
        <nav className="mobile-nav" aria-label="Practice sheets">
          <div className="mobile-brand">
            <div className="brandmark">P</div>
            <b>patternlab</b>
          </div>
          <div className="mobile-tabs">
            <button
              type="button"
              className={`mobile-tab ${section === 'dsa' ? 'active' : ''}`}
              onClick={() => setSection('dsa')}
            >
              DSA
            </button>
            <button
              type="button"
              className={`mobile-tab ${section === 'streams' ? 'active' : ''}`}
              onClick={() => setSection('streams')}
            >
              Streams
            </button>
            <button
              type="button"
              className={`mobile-tab ${section === 'lld' ? 'active' : ''}`}
              onClick={() => setSection('lld')}
            >
              LLD
            </button>
            <button
              type="button"
              className={`mobile-tab ${section === 'ai' ? 'active' : ''}`}
              onClick={() => setSection('ai')}
            >
              AI
            </button>
          </div>
        </nav>

        <header className="topbar">
          <div>
            <div className="eyebrow">{headerTitle.eyebrow}</div>
            <h1>
              {headerTitle.title}
              <span>.</span>
            </h1>
            <p className="sub">{headerTitle.sub}</p>
          </div>
          <div className="date-chip">
            <Target size={16} /> {headerTitle.chip}
          </div>
        </header>

        <section className="stats">
          <div className="stat">
            <div className="stat-icon purple">
              <Target size={18} />
            </div>
            <div>
              <span>TOTAL ITEMS</span>
              <strong>{totalItems}</strong>
              <small>DSA, Streams, LLD &amp; AI</small>
            </div>
          </div>
          <div className="stat">
            <div className="stat-icon green">
              <Check size={18} />
            </div>
            <div>
              <span>SOLVED</span>
              <strong>{done}</strong>
              <small>Keep the momentum</small>
            </div>
          </div>
          <div className="stat">
            <div className="stat-icon amber">
              <Clock3 size={18} />
            </div>
            <div>
              <span>REVISING</span>
              <strong>{doing}</strong>
              <small>Currently revisiting</small>
            </div>
          </div>
          <div className="stat">
            <div className="stat-icon pink">
              <Flame size={18} />
            </div>
            <div>
              <span>OVERALL PROGRESS</span>
              <strong>{pct}%</strong>
              <small>{totalItems - done} left to finish</small>
            </div>
          </div>
        </section>

        <div className="progress-line">
          <div style={{ width: `${pct}%` }} />
        </div>

        {section === 'dsa' && (
          <div className="content-grid">
            <section className="pattern-panel">
              <div className="panel-head">
                <div>
                  <div className="eyebrow">THE ROADMAP</div>
                  <h2>Choose a pattern</h2>
                </div>
                <span className="count-pill">{visible.length} patterns</span>
              </div>

              <div className="mobile-group-select">
                <select
                  value={group}
                  onChange={e => setGroup(e.target.value)}
                  aria-label="Filter DSA category"
                >
                  {dsaGroups.map(g => (
                    <option key={g} value={g}>
                      {g === 'All' ? 'All DSA categories' : g}
                    </option>
                  ))}
                </select>
              </div>

              <div className="search">
                <Search size={16} />
                <input
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search patterns or problems..."
                />
                <kbd>⌘ K</kbd>
              </div>
              <div className="pattern-list">
                {visible.map(item => {
                  const n = item.problems.filter(q => records[q.id]?.status === 'done').length;
                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => {
                        setSelected(item.id);
                        setFilter('All');
                      }}
                      className={`pattern-card ${selected === item.id ? 'selected' : ''}`}
                    >
                      <div className="pattern-index">
                        {String(dsaPatterns.indexOf(item) + 1).padStart(2, '0')}
                      </div>
                      <div className="pattern-info">
                        <b>{item.name}</b>
                        <span>{item.description}</span>
                        <div className="tiny-progress">
                          <div>
                            <i style={{ width: `${(n / item.problems.length) * 100}%` }} />
                          </div>
                          <small>
                            {n}/{item.problems.length} solved
                          </small>
                        </div>
                      </div>
                      <ChevronRight size={16} className="chev" />
                    </button>
                  );
                })}
                {visible.length === 0 && (
                  <div className="empty">No patterns match that search.</div>
                )}
              </div>
            </section>

            <section className="detail-panel">
              <div className="detail-top">
                <div>
                  <div className="eyebrow">
                    PATTERN {String(dsaPatterns.indexOf(active) + 1).padStart(2, '0')} ·{' '}
                    {active.group.toUpperCase()}
                  </div>
                  <h2>{active.name}</h2>
                  <p>{active.description}</p>
                </div>
                <div className="detail-count">
                  <strong>
                    {active.problems.filter(x => records[x.id]?.status === 'done').length}
                    <span>/{active.problems.length}</span>
                  </strong>
                  <small>COMPLETED</small>
                </div>
              </div>
              <div className="detail-progress">
                <div
                  style={{
                    width: `${(active.problems.filter(x => records[x.id]?.status === 'done').length / active.problems.length) * 100}%`,
                  }}
                />
              </div>
              <div className="problem-toolbar">
                <b>
                  Practice set <span>({active.problems.length})</span>
                </b>
                <select value={filter} onChange={e => setFilter(e.target.value)}>
                  <option value="All">All</option>
                  <option value="Todo">Todo</option>
                  <option value="Doing">Revise</option>
                  <option value="Done">Solved</option>
                </select>
              </div>
              <div className="problem-list">
                {shown.map(problem => {
                  const status = records[problem.id]?.status || 'todo';
                  return (
                    <div className="problem-row" key={problem.id}>
                      <button
                        type="button"
                        title="Change status"
                        className={`status-btn ${status}`}
                        onClick={() => cycle(problem.id)}
                      >
                        {status === 'done' ? (
                          <Check size={15} />
                        ) : status === 'doing' ? (
                          <Clock3 size={15} />
                        ) : (
                          <Circle size={15} />
                        )}
                      </button>
                      <div className="problem-name">
                        <a href={problem.url} target="_blank" rel="noreferrer">
                          {problem.title}
                          <ExternalLink size={12} />
                        </a>
                        <div className="problem-meta">
                          <span>{problem.platform}</span>
                          {records[problem.id]?.note && (
                            <span className="has-note">NOTE ADDED</span>
                          )}
                        </div>
                      </div>
                      <span className={`difficulty ${problem.difficulty.toLowerCase()}`}>
                        {problem.difficulty}
                      </span>
                      <button
                        type="button"
                        className="note-btn"
                        onClick={() => setShowNotes(showNotes === problem.id ? null : problem.id)}
                      >
                        {records[problem.id]?.note ? 'Edit note' : 'Add note'}
                      </button>
                    </div>
                  );
                })}
                {shown.length === 0 && (
                  <div className="empty">
                    Nothing here yet. Change the status filter to see other problems.
                  </div>
                )}
              </div>
              <div className="legend">
                <span>
                  <i className="legend-dot todo" /> Todo
                </span>
                <span>
                  <i className="legend-dot doing" /> Revise
                </span>
                <span>
                  <i className="legend-dot done" /> Solved
                </span>
              </div>
              <div className="hint">
                <div className="hint-icon">✦</div>
                <div>
                  <b>How to use this tracker</b>
                  <p>
                    Click the circle to cycle through Todo → Revise → Solved. Add a note to
                    capture the key insight or mistake you want to remember.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {section === 'streams' && (
          <JavaStreamsSheet
            records={records}
            onCycle={cycle}
            onOpenNote={id => setShowNotes(showNotes === id ? null : id)}
          />
        )}

        {section === 'lld' && (
          <LldSheet
            records={records}
            onCycle={cycle}
            onOpenNote={id => setShowNotes(showNotes === id ? null : id)}
          />
        )}

        {section === 'ai' && (
          <AiEngineeringSheet
            state={aiState}
            storageError={aiStorageError}
            onChangeState={handleAiStateChange}
          />
        )}

        <footer>
          BUILT FOR CONSISTENT PRACTICE <span>·</span> YOUR PROGRESS IS SAVED LOCALLY ON THIS
          DEVICE
        </footer>
      </section>

      {showNotes && (
        <NoteModal
          title={activeNoteTitle}
          note={records[showNotes]?.note || ''}
          onChange={note => setNote(showNotes, note)}
          onClose={() => setShowNotes(null)}
        />
      )}
    </main>
  );
}
