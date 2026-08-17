import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Play, CheckCircle2 } from "lucide-react";

const DIFFICULTY_STYLES = {
  Easy: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
  Medium: "text-amber-400 bg-amber-500/10 border-amber-500/30",
  Hard: "text-red-400 bg-red-500/10 border-red-500/30",
};

// Mock problem bank — mirrors Problems.jsx ids
const MOCK_PROBLEMS = {
  1: {
    title: "Two Sum",
    difficulty: "Easy",
    tags: ["Array", "Hash Map"],
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    starterCode: `function twoSum(nums, target) {\n  // your code here\n}`,
  },
  2: {
    title: "Reverse Linked List",
    difficulty: "Easy",
    tags: ["Linked List"],
    description:
      "Given the head of a singly linked list, reverse the list, and return the reversed list.",
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" },
    ],
    starterCode: `function reverseList(head) {\n  // your code here\n}`,
  },
};

const DEFAULT_PROBLEM = {
  title: "Problem Not Found in Demo Set",
  difficulty: "Easy",
  tags: [],
  description:
    "This is placeholder content for a problem that isn't part of the current mock data set. In a real app, this would be fetched from the backend by ID.",
  examples: [],
  starterCode: `function solve() {\n  // your code here\n}`,
};

export default function ProblemDetail() {
  const { id } = useParams();
  const problem = MOCK_PROBLEMS[id] || DEFAULT_PROBLEM;

  const [code, setCode] = useState(problem.starterCode);
  const [output, setOutput] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput(null);
    // TODO: replace with real code execution API call
    await new Promise((resolve) => setTimeout(resolve, 700));
    setOutput({
      status: "Accepted",
      message: "All test cases passed (mock result).",
    });
    setIsRunning(false);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-950 px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-6xl mx-auto">
        <Link
          to="/problems"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Problems
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Problem statement */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <h1 className="text-2xl font-bold text-white">
                {problem.title}
              </h1>
              <span
                className={`text-xs font-semibold rounded-full border px-3 py-1 ${
                  DIFFICULTY_STYLES[problem.difficulty]
                }`}
              >
                {problem.difficulty}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-6">
              {problem.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-slate-400 bg-slate-800 rounded px-2 py-0.5"
                >
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              {problem.description}
            </p>

            {problem.examples.length > 0 && (
              <div className="space-y-3">
                {problem.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="bg-slate-800/60 border border-slate-800 rounded-lg p-4 text-sm"
                  >
                    <p className="text-slate-400 mb-1">
                      <span className="text-slate-500">Input:</span>{" "}
                      <code className="text-slate-200">{ex.input}</code>
                    </p>
                    <p className="text-slate-400">
                      <span className="text-slate-500">Output:</span>{" "}
                      <code className="text-slate-200">{ex.output}</code>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Code editor (mock) */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-800">
              <span className="text-sm text-slate-400">JavaScript</span>
              <button
                type="button"
                onClick={handleRun}
                disabled={isRunning}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/50 disabled:cursor-not-allowed text-slate-950 rounded-lg px-4 py-2 transition-colors"
              >
                <Play className="h-3.5 w-3.5" />
                {isRunning ? "Running..." : "Run Code"}
              </button>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 min-h-[300px] bg-slate-950 text-slate-200 font-mono text-sm p-5 outline-none resize-none"
            />

            {output && (
              <div className="border-t border-slate-800 px-5 py-4">
                <div className="flex items-center gap-2 text-emerald-400 text-sm font-semibold mb-1">
                  <CheckCircle2 className="h-4 w-4" />
                  {output.status}
                </div>
                <p className="text-slate-400 text-xs">{output.message}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}