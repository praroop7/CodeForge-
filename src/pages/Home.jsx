import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Code2, Trophy, Users, Zap, ArrowRight, CheckCircle2 } from "lucide-react";

const FEATURES = [
  {
    icon: Code2,
    title: "Solve Problems",
    description: "Sharpen your skills with hand-picked coding challenges across all difficulty levels.",
  },
  {
    icon: Trophy,
    title: "Compete in Contests",
    description: "Join live contests, race the clock, and climb the ranks against real developers.",
  },
  {
    icon: Users,
    title: "Leaderboard",
    description: "Track your progress and see how you stack up against the CodeForge community.",
  },
  {
    icon: Zap,
    title: "Instant Feedback",
    description: "Get real-time results on every submission with detailed test case breakdowns.",
  },
];

const STATS = [
  { label: "Problems Solved Daily", value: 12400, suffix: "+" },
  { label: "Active Developers", value: 8600, suffix: "+" },
  { label: "Contests Hosted", value: 340, suffix: "" },
  { label: "Avg. Response Time", value: 120, suffix: "ms" },
];

const PLATFORMS = ["LeetCode", "Codeforces", "AtCoder", "CodeChef", "HackerRank", "CodeForge"];

const CODE_LINES = [
  { text: "function twoSum(nums, target) {", indent: 0 },
  { text: "const seen = new Map();", indent: 1 },
  { text: "for (let i = 0; i < nums.length; i++) {", indent: 1 },
  { text: "const complement = target - nums[i];", indent: 2 },
  { text: "if (seen.has(complement)) {", indent: 2 },
  { text: "return [seen.get(complement), i];", indent: 3 },
  { text: "}", indent: 2 },
  { text: "seen.set(nums[i], i);", indent: 2 },
  { text: "}", indent: 1 },
  { text: "}", indent: 0 },
];

function useTypewriter(lines, speed = 18) {
  const [visibleLines, setVisibleLines] = useState([]);
  const [currentText, setCurrentText] = useState("");
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    let lineIndex = 0;
    let charIndex = 0;
    let cancelled = false;
    const collected = [];

    function typeNext() {
      if (cancelled) return;
      if (lineIndex >= lines.length) {
        setTimeout(() => {
          if (cancelled) return;
          setIsResetting(true);
          setTimeout(() => {
            if (cancelled) return;
            collected.length = 0;
            setVisibleLines([]);
            setCurrentText("");
            setIsResetting(false);
            lineIndex = 0;
            charIndex = 0;
            typeNext();
          }, 400);
        }, 2200);
        return;
      }
      const fullLine = lines[lineIndex]?.text ?? "";
      if (charIndex <= fullLine.length) {
        setCurrentText(fullLine.slice(0, charIndex));
        charIndex++;
        setTimeout(typeNext, speed);
      } else {
        if (lines[lineIndex]) {
          collected.push(lines[lineIndex]);
          setVisibleLines([...collected]);
        }
        setCurrentText("");
        lineIndex++;
        charIndex = 0;
        setTimeout(typeNext, 120);
      }
    }

    typeNext();
    return () => {
      cancelled = true;
    };
  }, [lines, speed]);

  return { visibleLines, currentText, isResetting };
}

function useCountUp(target, duration = 1500) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = null;
    let frame;

    function step(timestamp) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.floor(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    }

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

function StatCounter({ value, suffix, label }) {
  const count = useCountUp(value);
  return (
    <div className="text-center">
      <p className="text-3xl sm:text-4xl font-extrabold text-zinc-50 tabular-nums">
        {count.toLocaleString()}
        <span className="text-gold-100">{suffix}</span>
      </p>
      <p className="text-zinc-500 text-xs sm:text-sm mt-1">{label}</p>
    </div>
  );
}

export default function Home() {
  const { visibleLines, currentText, isResetting } = useTypewriter(CODE_LINES);

  return (
    <div className="relative bg-charcoal-950 min-h-[calc(100vh-64px)] overflow-hidden">
      <div className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-gold-100/8 rounded-full blur-[120px] animate-[float_10s_ease-in-out_infinite]" />
      <div className="absolute top-[20%] right-[5%] w-[400px] h-[400px] bg-gold-200/6 rounded-full blur-[100px] animate-[float_14s_ease-in-out_infinite_reverse]" />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -40px); }
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>

      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-28 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-charcoal-900/80 border border-charcoal-700 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-100 animate-pulse" />
              <span className="text-xs font-medium text-zinc-300">
                Now tracking LeetCode, Codeforces &amp; AtCoder
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-50 tracking-tight animate-fade-in-up">
              Build. Solve.{" "}
              <span className="text-gold-100">Forge</span> your skills.
            </h1>
            <p className="mt-6 max-w-xl mx-auto lg:mx-0 text-lg text-zinc-400 animate-fade-in-up [animation-delay:100ms] opacity-0 [animation-fill-mode:forwards]">
              CodeForge is your all-in-one developer productivity dashboard —
              practice problems, compete in contests, and track your growth
              as an engineer.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 animate-fade-in-up [animation-delay:200ms] opacity-0 [animation-fill-mode:forwards]">
              <Link
                to="/register"
                className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 text-sm font-semibold bg-gold-100 hover:bg-gold-50 text-charcoal-950 rounded-xl px-6 py-3 transition-all duration-300 hover:shadow-glow"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/problems"
                className="w-full sm:w-auto text-sm font-semibold border border-charcoal-600 text-zinc-200 hover:text-zinc-50 hover:border-charcoal-500 hover:bg-charcoal-900/50 rounded-xl px-6 py-3 transition-all duration-300"
              >
                Browse Problems
              </Link>
            </div>
          </div>

          <div className="animate-fade-in-up [animation-delay:150ms] opacity-0 [animation-fill-mode:forwards]">
            <div className="relative bg-charcoal-900 border border-charcoal-700 rounded-2xl shadow-premium overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-charcoal-700 bg-charcoal-800/50">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
                <span className="ml-3 text-xs text-zinc-500 font-mono">
                  two-sum.js
                </span>
              </div>
              <div
                className={`p-5 font-mono text-sm min-h-[280px] transition-opacity duration-300 ${
                  isResetting ? "opacity-0" : "opacity-100"
                }`}
              >
             {visibleLines.filter(Boolean).map((line, i) => (
                  <div key={i} style={{ paddingLeft: `${(line?.indent ?? 0) * 16}px` }}>
                    <span className="text-zinc-600 select-none mr-3">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                   <span className="text-zinc-300">{line?.text}</span>
                  </div>
                ))}
                {visibleLines.length < CODE_LINES.length && (
                  <div
                    style={{
                      paddingLeft: `${(CODE_LINES[visibleLines.length]?.indent ?? 0) * 16}px`,
                    }}
                  >
                    <span className="text-zinc-600 select-none mr-3">
                      {String(visibleLines.length + 1).padStart(2, "0")}
                    </span>
                    <span className="text-zinc-300">{currentText}</span>
                    <span className="inline-block w-[7px] h-[14px] bg-gold-100 ml-0.5 animate-pulse align-middle" />
                  </div>
                )}
              </div>
              <div className="flex items-center gap-2 px-5 py-3 border-t border-charcoal-700 bg-charcoal-800/30">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-xs text-zinc-500">
                  All test cases passed
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 bg-charcoal-900/40 border border-charcoal-700 rounded-2xl py-8 px-6">
          {STATS.map((stat) => (
            <StatCounter key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section className="relative py-6 border-y border-charcoal-700 bg-charcoal-900/30 overflow-hidden">
        <div className="flex whitespace-nowrap animate-[marquee_20s_linear_infinite]">
          {[...PLATFORMS, ...PLATFORMS, ...PLATFORMS].map((platform, i) => (
            <span
              key={i}
              className="mx-8 text-sm font-medium text-zinc-600 tracking-wide uppercase"
            >
              {platform}
            </span>
          ))}
        </div>
      </section>

      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                style={{ animationDelay: `${300 + i * 100}ms` }}
                className="group relative bg-charcoal-900/60 border border-charcoal-700 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium hover:border-charcoal-600 animate-fade-in-up opacity-0 [animation-fill-mode:forwards]"
              >
                <div className="h-11 w-11 rounded-xl bg-gold-100/10 flex items-center justify-center mb-4 group-hover:bg-gold-100/20 transition-colors">
                  <Icon className="h-5 w-5 text-gold-100" />
                </div>
                <h3 className="text-zinc-50 font-semibold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}