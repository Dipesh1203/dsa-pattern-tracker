'use client';

import { useEffect, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  FileText,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type {
  AiPaperRef,
  AiProgressEntry,
  AiResourceLink,
  AiStatus,
  AiSubtopic,
} from '../data/aiTypes';
import {
  AI_PRIORITY_BADGE,
  AI_STATUS_LABELS,
  isSafeHttpUrl,
} from '../lib/aiProgressRepo';

type AiStudyModalProps = {
  subtopic: AiSubtopic;
  entry: AiProgressEntry;
  prerequisites: { item: AiSubtopic; met: boolean }[];
  onUpdate: (patch: Partial<AiProgressEntry>) => void;
  onClose: () => void;
  onOpenSubtopic: (id: string) => void;
};

const ALL_STATUSES: AiStatus[] = ['not_started', 'in_progress', 'completed', 'skipped'];

export function AiStudyModal({
  subtopic,
  entry,
  prerequisites,
  onUpdate,
  onClose,
  onOpenSubtopic,
}: AiStudyModalProps) {
  const [resLabel, setResLabel] = useState('');
  const [resUrl, setResUrl] = useState('');
  const [paperCitation, setPaperCitation] = useState('');
  const [paperUrl, setPaperUrl] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const effectiveHours = entry.effortHours ?? subtopic.defaultEffortHours;

  const addCustomResource = () => {
    const url = resUrl.trim();
    if (!isSafeHttpUrl(url)) {
      setLinkError('Enter a valid http:// or https:// URL.');
      return;
    }
    const nextItem: AiResourceLink = {
      label: resLabel.trim() || url,
      url,
      type: 'Custom',
    };
    onUpdate({ customResources: [...entry.customResources, nextItem] });
    setResLabel('');
    setResUrl('');
    setLinkError(null);
  };

  const removeCustomResource = (idx: number) => {
    onUpdate({
      customResources: entry.customResources.filter((_, i) => i !== idx),
    });
  };

  const addCustomPaper = () => {
    const url = paperUrl.trim();
    if (!isSafeHttpUrl(url)) {
      setLinkError('Enter a valid http:// or https:// paper URL.');
      return;
    }
    const nextPaper: AiPaperRef = {
      citation: paperCitation.trim() || url,
      url,
    };
    onUpdate({ customPapers: [...entry.customPapers, nextPaper] });
    setPaperCitation('');
    setPaperUrl('');
    setLinkError(null);
  };

  const removeCustomPaper = (idx: number) => {
    onUpdate({
      customPapers: entry.customPapers.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={`Study session: ${subtopic.topic}`}>
      <div className="note-modal study-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="eyebrow">
              STUDY SESSION · {subtopic.phase.toUpperCase()} · {subtopic.level} · {subtopic.module}
            </div>
            <h3>{subtopic.topic}</h3>
            <p className="study-subtitle">{subtopic.subtopic}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close study session">
            <X size={18} />
          </button>
        </div>

        <div className="study-controls-grid">
          <div>
            <span className="mini-label">STATUS</span>
            <div className="status-seg">
              {ALL_STATUSES.map(st => (
                <button
                  key={st}
                  type="button"
                  className={`seg-btn st-${st} ${entry.status === st ? 'active' : ''}`}
                  onClick={() => onUpdate({ status: st })}
                >
                  {AI_STATUS_LABELS[st]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mini-label">CONFIDENCE (1–5)</span>
            <div className="conf-row">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  type="button"
                  className={`conf-btn ${entry.confidence === n ? 'active' : ''}`}
                  onClick={() => onUpdate({ confidence: entry.confidence === n ? 0 : n })}
                  aria-label={`Set confidence to ${n}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="mini-label">EST. EFFORT (HRS)</span>
            <input
              type="number"
              min={0.5}
              step={0.5}
              className="effort-input"
              value={effectiveHours}
              onChange={e => {
                const v = Number(e.target.value);
                if (Number.isFinite(v) && v > 0) {
                  onUpdate({ effortHours: v });
                }
              }}
              aria-label="Estimated effort in hours"
            />
          </div>
        </div>

        <div className="study-meta-line">
          <span className={`badge ai-prio ${AI_PRIORITY_BADGE[subtopic.priority]}`}>
            {subtopic.priority}
          </span>
          <span className="muted-caption">Workbook Row {subtopic.workbookRow}</span>
          {entry.lastStudied && (
            <span className="muted-caption">Last studied: {entry.lastStudied}</span>
          )}
        </div>

        <div className="concept-split">
          <div className="mini-panel">
            <div className="mini-panel-title">What you should be able to do</div>
            <p className="study-text">{subtopic.outcome}</p>
          </div>
          <div className="mini-panel">
            <div className="mini-panel-title">Hands-on task / deliverable</div>
            <p className="study-text">{subtopic.task}</p>
          </div>
        </div>

        {prerequisites.length > 0 && (
          <div className="mini-panel">
            <div className="mini-panel-title">Prerequisites</div>
            <div className="prereq-chips">
              {prerequisites.map(({ item, met }) => (
                <button
                  key={item.id}
                  type="button"
                  className={`prereq-chip ${met ? 'met' : 'unmet'}`}
                  onClick={() => onOpenSubtopic(item.id)}
                >
                  <CheckCircle2 size={12} />
                  <span>
                    {item.level}: {item.topic}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="concept-split">
          <div className="mini-panel">
            <div className="mini-panel-title">
              <BookOpen size={13} /> Free learning resources
            </div>
            <div className="link-stack">
              {subtopic.resources.map((r, i) => (
                <a
                  key={`${r.url}-${i}`}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ai-link-row"
                >
                  <span className="op-chip">{r.type}</span>
                  <span className="ai-link-label">{r.label}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
              {entry.customResources.map((r, i) => (
                <div key={`cr-${r.url}-${i}`} className="ai-link-custom">
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ai-link-row"
                  >
                    <span className="op-chip">Custom</span>
                    <span className="ai-link-label">{r.label}</span>
                    <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    className="icon-del"
                    onClick={() => removeCustomResource(i)}
                    aria-label={`Remove ${r.label}`}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              {subtopic.resources.length === 0 && entry.customResources.length === 0 && (
                <span className="muted-caption">No resources listed. Add one below.</span>
              )}
            </div>
            <div className="inline-add">
              <input
                value={resLabel}
                onChange={e => setResLabel(e.target.value)}
                placeholder="Label (optional)"
              />
              <input
                value={resUrl}
                onChange={e => setResUrl(e.target.value)}
                placeholder="https://..."
              />
              <button type="button" className="reveal-btn" onClick={addCustomResource}>
                <Plus size={12} /> Add
              </button>
            </div>
          </div>

          <div className="mini-panel">
            <div className="mini-panel-title">
              <FileText size={13} /> Research papers / primary reading
            </div>
            <div className="link-stack">
              {subtopic.papers.map((p, i) => (
                <a
                  key={`${p.url}-${i}`}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ai-link-row"
                >
                  <span className="ai-link-label">{p.citation}</span>
                  <ExternalLink size={12} />
                </a>
              ))}
              {entry.customPapers.map((p, i) => (
                <div key={`cp-${p.url}-${i}`} className="ai-link-custom">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ai-link-row"
                  >
                    <span className="ai-link-label">{p.citation}</span>
                    <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    className="icon-del"
                    onClick={() => removeCustomPaper(i)}
                    aria-label={`Remove ${p.citation}`}
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
              {subtopic.papers.length === 0 && entry.customPapers.length === 0 && (
                <span className="muted-caption">No primary paper linked for this row.</span>
              )}
            </div>
            <div className="inline-add">
              <input
                value={paperCitation}
                onChange={e => setPaperCitation(e.target.value)}
                placeholder="Author, Title"
              />
              <input
                value={paperUrl}
                onChange={e => setPaperUrl(e.target.value)}
                placeholder="https://arxiv.org/..."
              />
              <button type="button" className="reveal-btn" onClick={addCustomPaper}>
                <Plus size={12} /> Add
              </button>
            </div>
          </div>
        </div>

        {linkError && <div className="error-banner">{linkError}</div>}

        <div className="mini-panel">
          <div className="mini-panel-title">Study notes</div>
          <textarea
            value={entry.notes}
            onChange={e => onUpdate({ notes: e.target.value })}
            placeholder="Key takeaways, tricky concepts, experiment numbers, or links to your code..."
          />
        </div>

        <div className="study-footer">
          <button type="button" className="save-note" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
