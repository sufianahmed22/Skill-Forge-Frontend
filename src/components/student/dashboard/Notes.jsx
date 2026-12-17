import React, { useEffect, useState } from 'react';
import { Trash2, Plus } from 'lucide-react';

const STORAGE_KEY = 'skillforge_notes';

// There's no notes backend — this used to show two hardcoded fake notes
// with no way to add or remove your own. Replaced with a real (if simple)
// working feature: notes you add are saved in this browser via
// localStorage, so they persist across visits on this device.
const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(saved)) setNotes(saved);
    } catch {
      // ignore corrupt storage, start fresh
    }
  }, []);

  const persist = (next) => {
    setNotes(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable (private browsing, quota) — note still shows for this session
    }
  };

  const addNote = () => {
    const text = draft.trim();
    if (!text) return;
    persist([{ id: Date.now(), text }, ...notes]);
    setDraft('');
  };

  const removeNote = (id) => {
    persist(notes.filter((n) => n.id !== id));
  };

  return (
    <div className="p-6 bg-panel rounded-xl shadow space-y-6">
      <h2 className="text-xl font-bold text-ember-hot">Notes</h2>

      <div className="flex gap-2">
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write a note about this course..."
          rows={2}
          className="flex-1 p-3 rounded-lg border border-line bg-panel-raised text-spark placeholder-steel-dim focus:outline-none focus:border-ember-core resize-none"
        />
        <button
          onClick={addNote}
          disabled={!draft.trim()}
          className="px-4 py-2 h-fit bg-ember-core hover:bg-ember-core-dim disabled:opacity-50 disabled:cursor-not-allowed text-spark rounded-lg flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </div>

      {notes.length === 0 ? (
        <p className="text-steel-dim text-sm">
          No notes yet — jot down anything worth remembering as you go.
        </p>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <div
              key={note.id}
              className="p-4 rounded-lg border border-line bg-panel-raised shadow-sm flex items-start justify-between gap-3"
            >
              <p className="text-steel text-sm whitespace-pre-wrap">{note.text}</p>
              <button
                onClick={() => removeNote(note.id)}
                className="text-steel-dim hover:text-ember-hot shrink-0 transition-colors"
                title="Delete note"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notes;
