import { Link } from "react-router-dom";
import {
  Flame,
  CheckCircle2,
  Trophy,
  TrendingUp,
  Clock,
  ArrowRight,
  Target,
  Code2,
} from "lucide-react";

const STATS = [
  { label: "Problems Solved", value: "298", icon: CheckCircle2 },
  { label: "Current Streak", value: "6 days", icon: Flame },
  { label: "Global Rank", value: "#10", icon: Trophy },
  { label: "Avg Rating", value: "1710", icon: TrendingUp },
];

const PLATFORM_RATINGS = [
  { platform: "CodeForge", rating: 7420, max: 10000 },
  { platform: "LeetCode", rating: 1710, max: 3000 },
  { platform: "Codeforces", rating: 1580, max: 3000 },
  { platform: "AtCoder", rating: 1420, max: 3000 },
  { platform: "CodeChef", rating: 1540, max: 3000 },
];

const SKILL_BREAKDOWN = [
  { topic: "Arrays & Strings", solved: 84, total: 100 },
  { topic: "Dynamic Programming", solved: 42, total: 90 },
  { topic: "Graphs", solved: 38, total: 75 },
  { topic: "Trees", solved: 56, total: 70 },
  { topic: "Greedy", solved: 29, total: 50 },
  { topic: "Binary Search", solved: 33, total: 40 },
];

const RECENT_ACTIVITY = [
  { id: 1, title: "Two Sum", result: "Accepted", platform: "CodeForge", time: "2h ago" },
  { id: 2, title: "Merge Intervals", result: "Wrong Answer", platform: "LeetCode", time: "5h ago" },
  { id: 3, title: "Valid Parentheses", result: "Accepted", platform: "CodeForge", time: "1d ago" },
  { id: 4, title: "Course Schedule", result: "Accepted", platform: "Codeforces", time: "2d ago" },
  { id: 5, title: "Word Ladder", result: "Time Limit Exceeded", platform: "AtCoder", time: "3d ago" },
];

const UPCOMING_CONTESTS = [
  { id: 1, title: "Weekly Contest 412", platform: "LeetCode", time: "Starts in 8h 40m" },
  { id: 2, title: "Codeforces Round 981 (Div. 2)", platform: "Codeforces", time: "Starts in 1d 3h" },
  { id: 3, title: "Starters 145", platform: "CodeChef", time: "Starts in 5d 6h" },
];

const GOALS = [
  { label: "Solve 350 problems", current: 298, target: 350 },
  { label: "Reach 1800 LeetCode rating", current: 1710, target: 1800 },
  { label: "30-day streak", current: 6, target: 30 },
];

const RESULT_STYLES = {
  Accepted: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  "Wrong Answer": "text-red-400 bg-red-500/10 border-red-500/30",
  "Time Limit Exceeded": "text-amber-400 bg-amber-500/10 border-amber-500/30",
};

const HEATMAP = Array.from({ length: 98 }, () => Math.floor(Math.random() * 5));
const HEATMAP_COLORS = [
  "bg-charcoal-800",
  "bg-gold-300/40",
  "bg-gold-200/60",
  "bg-gold-100/80",
  "bg-gold-100",
];

export default function Dashboard() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-charcoal-950 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">
            Welcome back
          </h1>
          <p className="text-zinc-400 mt-1 text-sm">
            Here's what's happening with your progress.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {STATS.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-5"
              >
                <Icon className="h-5 w-5 mb-3 text-gold-100" />
                <p className="text-2xl font-bold text-zinc-50">{stat.value}</p>
                <p className="text-zinc-500 text-xs mt-1">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-zinc-50 font-semibold">Submission Activity</h2>
            <span className="text-xs text-zinc-500">Last 14 weeks</span>
          </div>
          <div className="grid grid-cols-14 gap-1 overflow-x-auto">
            {HEATMAP.map((level, i) => (
              <div
                key={i}
                className={`h-3.5 w-3.5 rounded-sm ${HEATMAP_COLORS[level]}`}
                title={`${level} submissions`}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-xs text-zinc-500">
            <span>Less</span>
            {HEATMAP_COLORS.map((color, i) => (
              <div key={i} className={`h-3 w-3 rounded-sm ${color}`} />
            ))}
            <span>More</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6">
            <h2 className="text-zinc-50 font-semibold mb-5">Platform Ratings</h2>
            <div className="space-y-4">
              {PLATFORM_RATINGS.map((p) => (
                <div key={p.platform}>
                  <div className="flex items-center justify-between mb-1.5 text-sm">
                    <span className="text-zinc-300 font-medium">{p.platform}</span>
                    <span className="text-zinc-400">{p.rating.toLocaleString()}</span>
                  </div>
                  <div className="h-2 bg-charcoal-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gold-100"
                      style={{ width: `${Math.min((p.rating / p.max) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <Target className="h-4 w-4 text-gold-100" />
              <h2 className="text-zinc-50 font-semibold">Goals</h2>
            </div>
            <div className="space-y-4">
              {GOALS.map((goal) => {
                const pct = Math.min((goal.current / goal.target) * 100, 100);
                return (
                  <div key={goal.label}>
                    <p className="text-zinc-300 text-xs mb-1.5">{goal.label}</p>
                    <div className="h-2 bg-charcoal-800 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gold-100"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <p className="text-zinc-500 text-xs mt-1">
                      {goal.current} / {goal.target}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-5">
            <Code2 className="h-4 w-4 text-gold-100" />
            <h2 className="text-zinc-50 font-semibold">Skill Breakdown</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {SKILL_BREAKDOWN.map((skill) => {
              const pct = Math.round((skill.solved / skill.total) * 100);
              return (
                <div key={skill.topic}>
                  <div className="flex items-center justify-between mb-1.5 text-sm">
                    <span className="text-zinc-300">{skill.topic}</span>
                    <span className="text-zinc-500 text-xs">
                      {skill.solved}/{skill.total}
                    </span>
                  </div>
                  <div className="h-2 bg-charcoal-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gold-200"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-700">
              <h2 className="text-zinc-50 font-semibold">Recent Activity</h2>
              <Link
                to="/problems"
                className="text-xs text-gold-100 hover:text-gold-50 flex items-center gap-1 transition"
              >
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <ul className="divide-y divide-charcoal-700">
              {RECENT_ACTIVITY.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between px-6 py-4"
                >
                  <div className="min-w-0">
                    <p className="text-zinc-50 font-medium truncate">
                      {item.title}
                    </p>
                    <p className="text-zinc-500 text-xs mt-0.5">
                      {item.platform} · {item.time}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 text-xs font-semibold rounded-full border px-3 py-1 ${
                      RESULT_STYLES[item.result]
                    }`}
                  >
                    {item.result}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-charcoal-700">
              <h2 className="text-zinc-50 font-semibold">Upcoming Contests</h2>
              <Link
                to="/contest"
                className="text-xs text-gold-100 hover:text-gold-50 flex items-center gap-1 transition"
              >
                View all <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <ul className="divide-y divide-charcoal-700">
              {UPCOMING_CONTESTS.map((contest) => (
                <li key={contest.id} className="px-6 py-4">
                  <p className="text-zinc-50 font-medium text-sm truncate">
                    {contest.title}
                  </p>
                  <p className="text-zinc-500 text-xs mt-1 flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {contest.time}
                  </p>
                  <span className="inline-block mt-2 text-xs text-zinc-400 bg-charcoal-800 rounded px-2 py-0.5">
                    {contest.platform}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}