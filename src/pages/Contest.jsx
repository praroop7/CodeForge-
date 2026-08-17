import { useState } from "react";
import { Clock, Users, Trophy, ExternalLink } from "lucide-react";

const STATUS_STYLES = {
  Live: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  Upcoming: "text-sky-400 bg-sky-500/10 border-sky-500/30",
  Ended: "text-zinc-400 bg-zinc-500/10 border-zinc-500/30",
};

const PLATFORM_STYLES = {
  CodeForge: "text-gold-100 bg-gold-100/10",
  LeetCode: "text-amber-300 bg-amber-500/10",
  Codeforces: "text-sky-300 bg-sky-500/10",
  AtCoder: "text-purple-300 bg-purple-500/10",
  CodeChef: "text-orange-300 bg-orange-500/10",
  HackerRank: "text-green-300 bg-green-500/10",
};

const MOCK_CONTESTS = [
  { id: 1, title: "Weekly Challenge #48", platform: "CodeForge", status: "Live", startsIn: "Ends in 2h 14m", participants: 1284, problems: 4, url: null },
  { id: 2, title: "Weekly Contest 412", platform: "LeetCode", status: "Upcoming", startsIn: "Starts in 8h 40m", participants: 18234, problems: 4, url: "https://leetcode.com/contest/" },
  { id: 3, title: "Codeforces Round 981 (Div. 2)", platform: "Codeforces", status: "Upcoming", startsIn: "Starts in 1d 3h", participants: 9021, problems: 6, url: "https://codeforces.com/contests" },
  { id: 4, title: "AtCoder Beginner Contest 372", platform: "AtCoder", status: "Upcoming", startsIn: "Starts in 2d 1h", participants: 5410, problems: 7, url: "https://atcoder.jp/contests/" },
  { id: 5, title: "CodeForge Sprint: Graphs & Trees", platform: "CodeForge", status: "Upcoming", startsIn: "Starts in 4d 2h", participants: 452, problems: 5, url: null },
  { id: 6, title: "Starters 145", platform: "CodeChef", status: "Upcoming", startsIn: "Starts in 5d 6h", participants: 3312, problems: 6, url: "https://www.codechef.com/contests" },
  { id: 7, title: "Biweekly Contest 138", platform: "LeetCode", status: "Ended", startsIn: "Ended 2 days ago", participants: 15678, problems: 4, url: "https://leetcode.com/contest/" },
  { id: 8, title: "Codeforces Round 979 (Div. 3)", platform: "Codeforces", status: "Ended", startsIn: "Ended 4 days ago", participants: 12980, problems: 8, url: "https://codeforces.com/contests" },
  { id: 9, title: "Weekly Challenge #47", platform: "CodeForge", status: "Ended", startsIn: "Ended 3 days ago", participants: 2103, problems: 4, url: null },
];

const STATUS_FILTERS = ["All", "Live", "Upcoming", "Ended"];
const PLATFORM_FILTERS = ["All", "CodeForge", "LeetCode", "Codeforces", "AtCoder", "CodeChef"];

export default function Contest() {
  const [activeStatus, setActiveStatus] = useState("All");
  const [activePlatform, setActivePlatform] = useState("All");

  const filteredContests = MOCK_CONTESTS.filter((contest) => {
    const matchesStatus = activeStatus === "All" || contest.status === activeStatus;
    const matchesPlatform = activePlatform === "All" || contest.platform === activePlatform;
    return matchesStatus && matchesPlatform;
  });

  return (
    <div className="min-h-[calc(100vh-64px)] bg-charcoal-950 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">
            Contests
          </h1>
          <p className="text-zinc-400 mt-1 text-sm">
            Live and upcoming contests across CodeForge, LeetCode, Codeforces,
            AtCoder, and more.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {STATUS_FILTERS.map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setActiveStatus(status)}
              className={`text-sm font-medium rounded-lg px-4 py-2.5 border transition-colors ${
                activeStatus === status
                  ? "bg-gold-100 border-gold-100 text-charcoal-950"
                  : "bg-charcoal-900 border-charcoal-700 text-zinc-300 hover:border-charcoal-600"
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {PLATFORM_FILTERS.map((platform) => (
            <button
              key={platform}
              type="button"
              onClick={() => setActivePlatform(platform)}
              className={`text-xs font-semibold rounded-full px-3.5 py-1.5 border transition-colors ${
                activePlatform === platform
                  ? "bg-zinc-100 border-zinc-100 text-charcoal-950"
                  : "bg-transparent border-charcoal-700 text-zinc-400 hover:border-charcoal-500 hover:text-zinc-200"
              }`}
            >
              {platform}
            </button>
          ))}
        </div>

        {filteredContests.length === 0 ? (
          <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl px-6 py-12 text-center text-zinc-500 text-sm">
            No contests match this filter.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredContests.map((contest) => (
              <div
                key={contest.id}
                className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6 hover:border-charcoal-600 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className={`shrink-0 text-xs font-bold rounded px-2 py-0.5 ${
                          PLATFORM_STYLES[contest.platform]
                        }`}
                      >
                        {contest.platform}
                      </span>
                      <h3 className="text-zinc-50 font-semibold text-lg truncate">
                        {contest.title}
                      </h3>
                      <span
                        className={`shrink-0 text-xs font-semibold rounded-full border px-3 py-1 ${
                          STATUS_STYLES[contest.status]
                        }`}
                      >
                        {contest.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        {contest.startsIn}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="h-4 w-4" />
                        {contest.participants.toLocaleString()} participants
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Trophy className="h-4 w-4" />
                        {contest.problems} problems
                      </span>
                    </div>
                  </div>

                  {contest.url && contest.url.length > 0 ? (
                    <a
                      href={contest.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-sm font-semibold rounded-lg px-5 py-2.5 transition-colors bg-charcoal-800 hover:bg-charcoal-700 text-zinc-50"
                    >
                      <span>Visit</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled={contest.status === "Ended"}
                      className="shrink-0 w-full sm:w-auto text-sm font-semibold rounded-lg px-5 py-2.5 transition-colors bg-gold-100 hover:bg-gold-50 text-charcoal-950 disabled:bg-charcoal-800 disabled:text-zinc-500 disabled:cursor-not-allowed"
                    >
                      <span>
                        {contest.status === "Live"
                          ? "Join Now"
                          : contest.status === "Upcoming"
                          ? "Set Reminder"
                          : "View Results"}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
