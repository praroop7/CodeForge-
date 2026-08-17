import {
  Trophy,
  Flame,
  CheckCircle2,
  Calendar,
  Award,
  Download,
} from "lucide-react";

const MILESTONES = [
  { id: 1, title: "Joined CodeForge", date: "Jan 2026", done: true },
  { id: 2, title: "Solved first 50 problems", date: "Feb 2026", done: true },
  { id: 3, title: "Reached 500 rating on CodeForge", date: "Mar 2026", done: true },
  { id: 4, title: "Completed first live contest", date: "Apr 2026", done: true },
  { id: 5, title: "30-day solving streak", date: "In progress", done: false },
  { id: 6, title: "Top 10 on Global Leaderboard", date: "In progress", done: false },
  { id: 7, title: "Solve 500 total problems", date: "Not started", done: false },
];

const SUMMARY_STATS = [
  { label: "Problems Solved", value: "298", icon: CheckCircle2 },
  { label: "Contests Joined", value: "14", icon: Trophy },
  { label: "Longest Streak", value: "58 days", icon: Flame },
  { label: "Member Since", value: "Jan 2026", icon: Calendar },
];

const BADGES = [
  { label: "Early Adopter", earned: true },
  { label: "50 Day Streak", earned: true },
  { label: "Contest Finalist", earned: true },
  { label: "Graph Master", earned: false },
  { label: "DP Wizard", earned: false },
  { label: "Top 10 Global", earned: false },
];

export default function Progress() {
  return (
    <div className="min-h-[calc(100vh-64px)] bg-charcoal-950 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">
              My Progress
            </h1>
            <p className="text-zinc-400 mt-1 text-sm">
              Your journey, achievements, and milestones on CodeForge.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 text-sm font-semibold border border-charcoal-600 hover:border-charcoal-500 text-zinc-200 hover:text-zinc-50 rounded-lg px-4 py-2.5 transition-colors shrink-0"
          >
            <Download className="h-4 w-4" />
            Export Summary
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {SUMMARY_STATS.map((stat) => {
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6">
            <h2 className="text-zinc-50 font-semibold mb-6">Milestones</h2>
            <div className="space-y-0">
              {MILESTONES.map((milestone, index) => (
                <div key={milestone.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`h-3 w-3 rounded-full shrink-0 mt-1.5 ${
                        milestone.done
                          ? "bg-gold-100"
                          : "bg-charcoal-700 border-2 border-charcoal-600"
                      }`}
                    />
                    {index !== MILESTONES.length - 1 && (
                      <div className="w-px flex-1 bg-charcoal-700 my-1" />
                    )}
                  </div>
                  <div className="pb-6">
                    <p
                      className={`font-medium text-sm ${
                        milestone.done ? "text-zinc-50" : "text-zinc-500"
                      }`}
                    >
                      {milestone.title}
                    </p>
                    <p className="text-zinc-500 text-xs mt-1">
                      {milestone.date}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-5">
              <Award className="h-4 w-4 text-gold-100" />
              <h2 className="text-zinc-50 font-semibold">Badges</h2>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className={`rounded-xl p-4 text-center border ${
                    badge.earned
                      ? "bg-gold-100/10 border-gold-100/30"
                      : "bg-charcoal-800/40 border-charcoal-700 opacity-50"
                  }`}
                >
                  <Trophy
                    className={`h-6 w-6 mx-auto mb-2 ${
                      badge.earned ? "text-gold-100" : "text-zinc-600"
                    }`}
                  />
                  <p
                    className={`text-xs font-medium ${
                      badge.earned ? "text-zinc-50" : "text-zinc-500"
                    }`}
                  >
                    {badge.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}