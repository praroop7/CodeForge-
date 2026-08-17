import { useState, useEffect } from "react";
import { Plus, Trash2, StickyNote, Loader2 } from "lucide-react";
import { supabase } from "../services/api/supabaseClient.js";
import { useAuth } from "../context/AuthContext.jsx";

const TAG_COLORS = {
  Algorithms: "text-gold-100 bg-gold-100/10",
  Patterns: "text-sky-400 bg-sky-500/10",
  System: "text-purple-400 bg-purple-500/10",
  General: "text-zinc-400 bg-zinc-500/10",
};

export default function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [newNote, setNewNote] = useState({ title: "", content: "", tag: "General" });

  useEffect(() => {
    if (!user) return;

    const fetchNotes = async () => {
      setIsLoading(true);
      const { data, error } = await supabase
        .from("notes")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setNotes(data);
      }
      setIsLoading(false);
    };

    fetchNotes();
  }, [user]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newNote.title.trim() || !newNote.content.trim() || !user) return;

    setIsSaving(true);
    setError("");

    const { data, error } = await supabase
      .from("notes")
      .insert([
        {
          user_id: user.id,
          title: newNote.title.trim(),
          content: newNote.content.trim(),
          tag: newNote.tag,
        },
      ])
      .select();

    if (error) {
      setError(error.message);
    } else {
      setNotes((prev) => [data[0], ...prev]);
      setNewNote({ title: "", content: "", tag: "General" });
      setIsAdding(false);
    }
    setIsSaving(false);
  };

  const handleDelete = async (id) => {
    const previousNotes = notes;
    setNotes((prev) => prev.filter((note) => note.id !== id));

    const { error } = await supabase.from("notes").delete().eq("id", id);

    if (error) {
      setError(error.message);
      setNotes(previousNotes);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-charcoal-950 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">
              Notes
            </h1>
            <p className="text-zinc-400 mt-1 text-sm">
              Quick notes and reminders from your problem-solving journey.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsAdding((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold bg-gold-100 hover:bg-gold-50 text-charcoal-950 rounded-lg px-4 py-2.5 transition-colors shrink-0"
          >
            <Plus className="h-4 w-4" />
            New Note
          </button>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg px-4 py-3 mb-6">
            {error}
          </div>
        )}

        {isAdding && (
          <form
            onSubmit={handleAdd}
            className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-5 mb-6 space-y-3"
          >
            <input
              type="text"
              placeholder="Note title"
              value={newNote.title}
              onChange={(e) =>
                setNewNote((prev) => ({ ...prev, title: e.target.value }))
              }
              className="w-full rounded-lg bg-charcoal-800 border border-charcoal-600 px-3 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 outline-none focus:border-gold-100"
            />
            <textarea
              placeholder="Write your note..."
              value={newNote.content}
              onChange={(e) =>
                setNewNote((prev) => ({ ...prev, content: e.target.value }))
              }
              rows={3}
              className="w-full rounded-lg bg-charcoal-800 border border-charcoal-600 px-3 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 outline-none focus:border-gold-100 resize-none"
            />
            <div className="flex items-center justify-between gap-3">
              <select
                value={newNote.tag}
                onChange={(e) =>
                  setNewNote((prev) => ({ ...prev, tag: e.target.value }))
                }
                className="rounded-lg bg-charcoal-800 border border-charcoal-600 px-3 py-2 text-sm text-zinc-50 outline-none focus:border-gold-100"
              >
                {Object.keys(TAG_COLORS).map((tag) => (
                  <option key={tag} value={tag}>
                    {tag}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={isSaving}
                className="inline-flex items-center gap-2 text-sm font-semibold bg-gold-100 hover:bg-gold-50 disabled:bg-gold-100/50 text-charcoal-950 rounded-lg px-4 py-2 transition-colors"
              >
                {isSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                {isSaving ? "Saving..." : "Save Note"}
              </button>
            </div>
          </form>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-6 w-6 text-zinc-600 animate-spin" />
          </div>
        ) : notes.length === 0 ? (
          <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl px-6 py-16 text-center">
            <StickyNote className="h-8 w-8 text-zinc-700 mx-auto mb-3" />
            <p className="text-zinc-500 text-sm">
              No notes yet. Add one to get started.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {notes.map((note) => (
              <div
                key={note.id}
                className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-5 hover:border-charcoal-600 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="text-zinc-50 font-semibold text-sm">
                    {note.title}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleDelete(note.id)}
                    className="shrink-0 text-zinc-600 hover:text-red-400 transition-colors"
                    aria-label="Delete note"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed mb-3">
                  {note.content}
                </p>
                <span
                  className={`inline-block text-xs font-medium rounded-full px-2.5 py-1 ${
                    TAG_COLORS[note.tag] || TAG_COLORS.General
                  }`}
                >
                  {note.tag}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}