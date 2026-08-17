import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, CheckCircle2 } from "lucide-react";

const DIFFICULTY_STYLES = {
  Easy: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  Medium: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  Hard: "text-red-400 bg-red-500/10 border-red-500/30",
};

const MOCK_PROBLEMS = [
  { id: 1, title: "Two Sum", difficulty: "Easy", tags: ["Array", "Hash Map"], solved: true },
  { id: 2, title: "Reverse Linked List", difficulty: "Easy", tags: ["Linked List"], solved: true },
  { id: 3, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", tags: ["String", "Sliding Window"], solved: false },
  { id: 4, title: "Merge Intervals", difficulty: "Medium", tags: ["Array", "Sorting"], solved: false },
  { id: 5, title: "Word Ladder", difficulty: "Hard", tags: ["Graph", "BFS"], solved: false },
  { id: 6, title: "Valid Parentheses", difficulty: "Easy", tags: ["Stack", "String"], solved: true },
  { id: 7, title: "Binary Tree Level Order Traversal", difficulty: "Medium", tags: ["Tree", "BFS"], solved: false },
  { id: 8, title: "Median of Two Sorted Arrays", difficulty: "Hard", tags: ["Array", "Binary Search"], solved: false },
  { id: 9, title: "Climbing Stairs", difficulty: "Easy", tags: ["Dynamic Programming"], solved: false },
  { id: 10, title: "Course Schedule", difficulty: "Medium", tags: ["Graph", "Topological Sort"], solved: false },
];

const DIFFICULTY_FILTERS = ["All", "Easy", "Medium", "Hard"];

export default function Problems() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDifficulty, setActiveDifficulty] = useState("All");

  const filteredProblems = useMemo(() => {
    return MOCK_PROBLEMS.filter((problem) => {
      const matchesSearch = problem.title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesDifficulty =
        activeDifficulty === "All" || problem.difficulty === activeDifficulty;
      return matchesSearch && matchesDifficulty;
    });
  }, [searchQuery, activeDifficulty]);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-charcoal-950 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">
            Problems
          </h1>
          <p className="text-zinc-400 mt-1 text-sm">
            Sharpen your skills with hand-picked coding challenges.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search problems..."
              className="w-full rounded-lg bg-charcoal-900 border border-charcoal-700 pl-9 pr-3 py-2.5 text-sm text-zinc-50 placeholder-zinc-500 outline-none transition focus:ring-2 focus:ring-gold-100/40 focus:border-gold-100"
            />
          </div>

          <div className="flex gap-2">
            {DIFFICULTY_FILTERS.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setActiveDifficulty(level)}
                className={`text-sm font-medium rounded-lg px-4 py-2.5 border transition-colors ${
                  activeDifficulty === level
                    ? "bg-gold-100 border-gold-100 text-charcoal-950"
                    : "bg-charcoal-900 border-charcoal-700 text-zinc-300 hover:border-charcoal-600"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden">
          {filteredProblems.length === 0 ? (
            <div className="px-6 py-12 text-center text-zinc-500 text-sm">
              No problems match your search.
            </div>
          ) : (
            <ul className="divide-y divide-charcoal-700">
              {filteredProblems.map((problem) => (
                <li key={problem.id}>
                  <Link
                    to={`/problems/${problem.id}`}
                    className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-charcoal-800/50 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <CheckCircle2
                        className={`h-5 w-5 shrink-0 ${
                          problem.solved ? "text-emerald-400" : "text-zinc-700"
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-zinc-50 font-medium truncate">
                          {problem.title}
                        </p>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {problem.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs text-zinc-400 bg-charcoal-800 rounded px-2 py-0.5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 text-xs font-semibold rounded-full border px-3 py-1 ${
                        DIFFICULTY_STYLES[problem.difficulty]
                      }`}
                    >
                      {problem.difficulty}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}