import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useCallback, useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { synonymAnalogyQuestions } from "../data/mockData";

type TestPhase = "test" | "result";

export default function MockTestScreen() {
  const { setCurrentScreen, addTestResult, activeTestId } = useApp();
  const questions = synonymAnalogyQuestions;
  const [phase, setPhase] = useState<TestPhase>("test");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(
    Array(questions.length).fill(null),
  );
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [showExplanation, setShowExplanation] = useState<number | null>(null);

  const handleSubmit = useCallback(() => {
    const score = answers.filter(
      (a, i) => a === questions[i].correctAnswer,
    ).length;
    addTestResult({
      testId: activeTestId ?? "t-new",
      testName: "Synonym Analogy Test",
      score,
      total: questions.length,
      date: new Date(),
      subject: "General Intelligence",
    });
    setPhase("result");
  }, [answers, questions, addTestResult, activeTestId]);

  useEffect(() => {
    if (phase !== "test") return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, handleSubmit]);

  const formatTime = (s: number) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  const score = answers.filter(
    (a, i) => a === questions[i].correctAnswer,
  ).length;
  const percentage = Math.round((score / questions.length) * 100);

  if (phase === "result") {
    return (
      <div className="flex flex-col">
        <div
          className={`px-4 pt-10 pb-6 text-white ${
            percentage >= 80
              ? "bg-gradient-to-r from-green-600 to-green-500"
              : percentage >= 60
                ? "bg-gradient-to-r from-primary to-primary/80"
                : "bg-gradient-to-r from-red-600 to-red-500"
          }`}
        >
          <h2 className="font-display text-xl font-bold">Test Complete! 🎉</h2>
          <div className="flex items-center gap-3 mt-3">
            <div className="text-center">
              <p className="text-3xl font-bold">
                {score}/{questions.length}
              </p>
              <p className="text-white/70 text-xs">Score</p>
            </div>
            <div className="h-12 w-px bg-white/30" />
            <div className="text-center">
              <p className="text-3xl font-bold">{percentage}%</p>
              <p className="text-white/70 text-xs">Accuracy</p>
            </div>
            <div className="h-12 w-px bg-white/30" />
            <div className="text-center">
              <p className="text-3xl font-bold">{questions.length - score}</p>
              <p className="text-white/70 text-xs">Wrong</p>
            </div>
          </div>
        </div>

        <div className="flex-1 p-4 space-y-3">
          {percentage < 60 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="text-sm font-semibold text-red-700">
                🚨 Weak Area Detected
              </p>
              <p className="text-xs text-red-600 mt-1">
                Synonym Analogy needs more practice. Review the explanations
                below.
              </p>
            </div>
          )}
          <h3 className="font-semibold text-foreground">Detailed Analysis</h3>
          {questions.map((q, i) => (
            <div
              key={q.id}
              className={`border rounded-xl p-3.5 ${
                answers[i] === q.correctAnswer
                  ? "border-green-200 bg-green-50"
                  : "border-red-200 bg-red-50"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground flex-1">
                  {i + 1}. {q.question}
                </p>
                <span className="text-lg">
                  {answers[i] === q.correctAnswer ? "✅" : "❌"}
                </span>
              </div>
              <div className="mt-2 flex gap-2 flex-wrap">
                <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full font-medium">
                  Correct: {q.options[q.correctAnswer]}
                </span>
                {answers[i] !== null && answers[i] !== q.correctAnswer && (
                  <span className="text-xs bg-red-200 text-red-800 px-2 py-0.5 rounded-full font-medium">
                    Your answer: {q.options[answers[i]!]}
                  </span>
                )}
              </div>
              <button
                type="button"
                className="mt-2 text-xs text-primary font-medium"
                onClick={() =>
                  setShowExplanation(showExplanation === i ? null : i)
                }
              >
                {showExplanation === i ? "Hide" : "Show"} Explanation
              </button>
              {showExplanation === i && (
                <p className="mt-2 text-xs text-muted-foreground bg-white rounded-lg p-2.5 border border-border">
                  {q.explanation}
                </p>
              )}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <Button
              className="flex-1 bg-primary text-white"
              onClick={() => {
                setCurrentQ(0);
                setAnswers(Array(questions.length).fill(null));
                setPhase("test");
                setTimeLeft(30 * 60);
              }}
            >
              Retry
            </Button>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setCurrentScreen("subjects")}
            >
              Back to Subjects
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[currentQ];

  return (
    <div className="flex flex-col min-h-screen">
      <div className="bg-secondary text-white px-4 pt-10 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-white/60">Synonym Analogy Test</p>
            <p className="font-semibold">
              Question {currentQ + 1} of {questions.length}
            </p>
          </div>
          <span className="text-sm bg-white/20 rounded-lg px-2.5 py-1 font-mono font-bold">
            {formatTime(timeLeft)}
          </span>
        </div>
        <Progress
          value={((currentQ + 1) / questions.length) * 100}
          className="mt-3 h-1.5 bg-white/20"
        />
      </div>

      <div className="flex-1 p-4">
        <div className="bg-card border border-border rounded-xl p-4 mb-4 shadow-card">
          <Badge className="mb-3 bg-primary/10 text-primary border-primary/20">
            {q.subject}
          </Badge>
          <p className="text-base font-semibold text-foreground leading-relaxed">
            {q.question}
          </p>
        </div>

        <div className="space-y-2.5">
          {q.options.map((opt, i) => (
            <button
              type="button"
              key={opt}
              onClick={() => {
                const newAnswers = [...answers];
                newAnswers[currentQ] = i;
                setAnswers(newAnswers);
              }}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                answers[currentQ] === i
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/50"
              }`}
              data-ocid={`test.option.${i + 1}`}
            >
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                  answers[currentQ] === i
                    ? "bg-primary text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {["A", "B", "C", "D"][i]}
              </span>
              <span className="text-sm text-foreground">{opt}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-border flex gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={() => setCurrentQ((prev) => Math.max(0, prev - 1))}
          disabled={currentQ === 0}
          data-ocid="test.prev_button"
        >
          Previous
        </Button>
        {currentQ < questions.length - 1 ? (
          <Button
            className="flex-1 bg-primary text-white"
            onClick={() => setCurrentQ((prev) => prev + 1)}
            data-ocid="test.next_button"
          >
            Next
          </Button>
        ) : (
          <Button
            className="flex-1 bg-green-600 text-white hover:bg-green-700"
            onClick={handleSubmit}
            data-ocid="test.submit_button"
          >
            Submit Test
          </Button>
        )}
      </div>
    </div>
  );
}
