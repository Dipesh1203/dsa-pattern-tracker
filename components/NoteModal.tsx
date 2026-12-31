'use client';

import { X } from 'lucide-react';

type NoteModalProps = {
  title: string;
  note: string;
  onChange: (note: string) => void;
  onClose: () => void;
};

export function NoteModal({ title, note, onChange, onClose }: NoteModalProps) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="note-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <div className="eyebrow">YOUR LEARNING LOG</div>
            <h3>{title}</h3>
          </div>
          <button type="button" onClick={onClose} aria-label="Close notes modal">
            <X size={18} />
          </button>
        </div>
        <p>Capture the approach, edge case, or mistake worth revisiting.</p>
        <textarea
          autoFocus
          value={note}
          onChange={e => onChange(e.target.value)}
          placeholder="e.g. Use a frequency map; remember to shrink the window while..."
        />
        <button type="button" className="save-note" onClick={onClose}>
          Save note
        </button>
      </div>
    </div>
  );
}
