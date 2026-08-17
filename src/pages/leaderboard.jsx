import { useMemo, useState } from "react";
import { Trophy, Medal, Crown, TrendingUp, TrendingDown, Minus } from "lucide-react";

const RANK_STYLES = {
  1: "text-yellow-400",
  2: "text-zinc-300",
  3: "text-amber-600",
};

const TIME_FILTERS = ["All Time", "This Month", "This Week"];
const PLATFORM_TABS = ["Global", "CodeForge", "LeetCode", "Codeforces", "AtCoder", "CodeChef"];

const BASE_USERS = [
  { name: "Ananya Sharma", handle: "@ananya_codes", trend: "up",
    ratings: { CodeForge: 9840, LeetCode: 2340, Codeforces: 2105, AtCoder: 1890, CodeChef: 2210 },
    solved: 412, streak: 58 },
  { name: "Rohan Mehta", handle: "@rohanm", trend: "up",
    ratings: { CodeForge: 9512, LeetCode: 2280, Codeforces: 2240, AtCoder: 1750, CodeChef: 1980 },
    solved: 398, streak: 41 },
  { name: "Wei Zhang", handle: "@weiz", trend: "down",
    ratings: { CodeForge: 9207, LeetCode: 2410, Codeforces: 1980, AtCoder: 2050, CodeChef: 1850 },
    solved: 385, streak: 33 },
  { name: "Priya Nair", handle: "@priyan", trend: "same",
    ratings: { CodeForge: 8890, LeetCode: 2190, Codeforces: 2020, AtCoder: 1690, CodeChef: 2100 },
    solved: 360, streak: 27 },
  { name: "Carlos Silva", handle: "@csilva", trend: "up",
    ratings: { CodeForge: 8654, LeetCode: 2050, Codeforces: 1890, AtCoder: 1820, CodeChef: 1720 },
    solved: 351, streak: 19 },
  { name: "Fatima Khan", handle: "@fkhan", trend: "down",
    ratings: { CodeForge: 8321, LeetCode: 2130, Codeforces: 1750, AtCoder: 1600, CodeChef: 1990 },
    solved: 340, streak: 22 },
  { name: "Daniel Kim", handle: "@dkim", trend: "up",
    ratings: { CodeForge: 8109, LeetCode: 1980, Codeforces: 1820, AtCoder: 1710, CodeChef: 1650 },
    solved: 332, streak: 15 },
  { name: "Sara Ali", handle: "@saraa", trend: "same",
    ratings: { CodeForge: 7890, LeetCode: 1890, Codeforces: 1690, AtCoder: 1580, CodeChef: 1770 },
    solved: 318, streak: 12 },
  { name: "Miguel Torres", handle: "@mtorres", trend: "down",
    ratings: { CodeForge: 7654, LeetCode: 1820, Codeforces: 1620, AtCoder: 1490, CodeChef: 1610 },
    solved: 305, streak: 9 },
  { name: "You", handle: "@you", trend: "up",
    ratings: { CodeForge: 7420, LeetCode: 1710, Codeforces: 1580, AtCoder: 1420, CodeChef: 1540 },
    solved: 298, streak: 6 },
];

function getGlobalScore(user) {
  const values = Object.values(user.ratings);
  return Math.round(values.reduce((sum, v) => sum + v, 0) / values.length);
}

function buildRankedList(platform) {
  const scored = BASE_USERS.map((user) => ({
    ...user,
    score: platform === "Global" ? getGlobalScore(user) : user.ratings[platform],
  }));

  return scored
    .sort((a, b) => b.score - a.score)
    .map((user, index) => ({ ...user, rank: index + 1 }));
}

const TREND_ICON = {
  up: <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />,
  down: <TrendingDown className="h-3.5 w-3.5 text-red-400" />,
  same: <Minus className="h-3.5 w-3.5 text-zinc-500" />,
};

export default function Leaderboard() {
  const [activeFilter, setActiveFilter] = useState("All Time");
  const [activePlatform, setActivePlatform] = useState("Global");

  const rankedUsers = useMemo(() => buildRankedList(activePlatform), [activePlatform]);
  const topThree = rankedUsers.slice(0, 3);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-charcoal-950 px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-zinc-50 tracking-tight">
            Leaderboard
          </h1>
          <p className="text-zinc-400 mt-1 text-sm">
            Global rankings combine performance across CodeForge, LeetCode,
            Codeforces, AtCoder, and CodeChef.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {PLATFORM_TABS.map((platform) => (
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

        <div className="flex gap-2 mb-6">
          {TIME_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`text-sm font-medium rounded-lg px-4 py-2.5 border transition-colors ${
                activeFilter === filter
                  ? "bg-gold-100 border-gold-100 text-charcoal-950"
                  : "bg-charcoal-900 border-charcoal-700 text-zinc-300 hover:border-charcoal-600"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {topThree.map((user) => (
            <div
              key={user.handle}
              className="bg-charcoal-900 border border-charcoal-700 rounded-2xl p-5 text-center"
            >
              <div className="flex justify-center mb-3">
                {user.rank === 1 ? (
                  <Crown className={`h-7 w-7 ${RANK_STYLES[1]}`} />
                ) : (
                  <Medal className={`h-7 w-7 ${RANK_STYLES[user.rank]}`} />
                )}
              </div>
              <p className="text-zinc-50 font-semibold truncate">{user.name}</p>
              <p className="text-zinc-500 text-xs mb-2 truncate">{user.handle}</p>
              <p className="text-gold-100 font-bold text-lg">
                {user.score.toLocaleString()}
              </p>
              <p className="text-zinc-500 text-xs">
                {activePlatform === "Global" ? "avg rating" : "rating"}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-charcoal-900 border border-charcoal-700 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-charcoal-700 text-zinc-400 text-left">
                <th className="px-6 py-3 font-medium">Rank</th>
                <th className="px-6 py-3 font-medium">User</th>
                <th className="px-6 py-3 font-medium text-right">
                  {activePlatform === "Global" ? "Avg Rating" : "Rating"}
                </th>
                <th className="px-6 py-3 font-medium text-right hidden sm:table-cell">Solved</th>
                <th className="px-6 py-3 font-medium text-right hidden sm:table-cell">Streak</th>
                <th className="px-6 py-3 font-medium text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal-700">
              {rankedUsers.map((user) => (
                <tr
                  key={user.handle}
                  className={`hover:bg-charcoal-800/50 transition-colors ${
                    user.name === "You" ? "bg-gold-100/5" : ""
                  }`}
                >
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-1.5 text-zinc-50 font-medium">
                      {user.rank <= 3 && (
                        <Trophy className={`h-4 w-4 ${RANK_STYLES[user.rank]}`} />
                      )}
                      #{user.rank}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-zinc-50 font-medium">{user.name}</p>
                    <p className="text-zinc-500 text-xs">{user.handle}</p>
                  </td>
                  <td className="px-6 py-4 text-right text-gold-100 font-semibold">
                    {user.score.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right text-zinc-300 hidden sm:table-cell">
                    {user.solved}
                  </td>
                  <td className="px-6 py-4 text-right text-zinc-300 hidden sm:table-cell">
                    {user.streak}d
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="inline-flex items-center justify-end">
                      {TREND_ICON[user.trend]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}