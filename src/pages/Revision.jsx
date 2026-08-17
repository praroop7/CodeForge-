import { useState } from "react";
import { RotateCcw, CheckCircle2, Circle, Clock } from "lucide-react";

const INITIAL_REVISION_ITEMS = [
  { id: 1, title: "Two Sum", topic: "Array", lastReviewed: "3 days ago", reviewed: true },
  { id: 2, title: "Dijkstra's Algorithm", topic: "Graph", lastReviewed: "1 week ago", reviewed: false },
  { id: 3, title: "LRU Cache", topic: "Design", lastReviewed: "2 days ago", reviewed: true },
  { id: 4, title: "Kadane's Algorithm", topic: "DP", lastReviewed: "5 days ago", reviewed: false },
  { id: 5, title: "Merge K Sorted Lists", topic: "Linked List", lastReviewed: "1 day ago", reviewed: true },
  { id: 6, title: "Topological Sort", topic: "Graph", lastReviewed: "2 weeks ago", reviewed: false },
];

const TOPIC_FILTERS = ["All", "Array", "Graph", "DP", "Design", "Linked List"];

export default function Revision() {
  const [items, setItems] = useState(INITIAL_REVISION_ITEMS);
  const [activeTopic, setActiveTopic] = useState("All");

  const toggleReviewed = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, reviewed: !item.reviewed, lastReviewed: "Just now" }
          : item
      )
    );
  };

  const filteredItems = items.filter(
    (item) => activeTopic === "All" || item.topic === activeTopic
  );

  const pendingCount = items.filter((item) => !item.reviewed).length;

  return (
    <div className="min-h-[calc(100vh-64px)] bg-charcoal-950 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">
            Revision
          </h1>
          <p className="text-zinc-400 mt-1 text-sm">
            Track concepts and problems you want to revisit.
            {pendingCount > 0 && (
              <span className="text-gold-100"> {pendingCount} pending review.</span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {TOPIC_FILTERS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setActiveTopic(topic)}
              className={`text-sm font-medium rounded-lg px-4 py-2.5 border transition-colors ${
                activeTopic === topic
                  ? "bg-gold-100 border-gold-100 text-charcoal-950"
                  : "bg-charcoal-900 border-charcoal-700 text-zinc-300 hover:border-charcoal-600"
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden">
          {filteredItems.length === 0 ? (
            <div className="px-6 py-12 text-center text-zinc-500 text-sm">
              No items in this topic yet.
            </div>
          ) : (
            <ul className="divide-y divide-charcoal-700">
              {filteredItems.map((item) => (
                <li key={item.id} className="flex items-center justify-between gap-4 px-6 py-4">
                  <button
                    type="button"
                    onClick={() => toggleReviewed(item.id)}
                    className="flex items-center gap-3 min-w-0 text-left group"
                  >
                    {item.reviewed ? (
                      <CheckCircle2 className="h-5 w-5 text-gold-100 shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-zinc-600 group-hover:text-zinc-400 shrink-0 transition-colors" />
                    )}
                    <div className="min-w-0">
                      <p
                        className={`font-medium text-sm truncate ${
                          item.reviewed ? "text-zinc-400 line-through" : "text-zinc-50"
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-zinc-500 text-xs mt-0.5 flex items-center gap-1.5">
                        <Clock className="h-3 w-3" />
                        Last reviewed {item.lastReviewed}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-zinc-400 bg-charcoal-800 rounded px-2 py-0.5">
                      {item.topic}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleReviewed(item.id)}
                      className="text-zinc-500 hover:text-gold-100 transition-colors"
                      aria-label="Mark for review again"
                      title="Mark for review again"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}