import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { dailyQuestions, socialPosts, subjects } from "../data/mockData";

const exams = ["All", "SSC", "Railway", "Banking", "WBCS"];

export default function HomeScreen() {
  const {
    user,
    language,
    setCurrentScreen,
    setSelectedSubjectId,
    selectedExam,
    setSelectedExam,
  } = useApp();
  const [dayQIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const q = dailyQuestions[dayQIndex];
  const qText = language === "en" ? q.en : language === "bn" ? q.bn : q.hi;
  const greeting =
    language === "en" ? "Good Morning" : language === "bn" ? "সুপ্রভাত" : "सुप্রভাত";
  const langLabel = { en: "EN", bn: "বাং", hi: "हिं" }[language];

  return (
    <div className="flex flex-col">
      {/* Hero banner — full-width, rounded-xl, with gradient overlay for text legibility */}
      <div className="relative mx-0 overflow-hidden">
        <img
          src="/assets/generated/care-institution-banner.dim_1200x400.jpg"
          alt="CARE Institution — Affordable Learning for Every Student"
          className="w-full object-cover"
          style={{ maxHeight: 180 }}
        />
        {/* Dark gradient overlay so the greeting text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />

        {/* Greeting + lang badge on top of the banner */}
        <div className="absolute inset-0 flex flex-col justify-between px-4 pt-10 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/80 text-sm">{greeting},</p>
              <h2 className="font-display text-xl font-bold text-white drop-shadow">
                {user?.name ?? "Student"} 👋
              </h2>
              <p className="text-white/70 text-xs mt-0.5">
                Ready to crack your exam today?
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-white/20 backdrop-blur-sm rounded-full px-2.5 py-1 font-medium text-white">
                {langLabel}
              </span>
              <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-base text-white font-bold">
                {user?.isGuest ? "👤" : (user?.name?.[0] ?? "S")}
              </div>
            </div>
          </div>

          {/* Exam selector chips */}
          <div className="flex gap-2 overflow-x-auto pb-0.5">
            {exams.map((e) => (
              <button
                type="button"
                key={e}
                onClick={() => setSelectedExam(e)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  selectedExam === e
                    ? "bg-white text-primary"
                    : "bg-white/20 backdrop-blur-sm text-white"
                }`}
                data-ocid={`exam.${e.toLowerCase()}_button`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 py-4 space-y-5">
        {/* Today's Goal */}
        <div className="bg-card rounded-xl p-4 shadow-card border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-foreground">
              🎯 Today's Goal
            </span>
            <span className="text-xs text-primary font-medium">3/5 topics</span>
          </div>
          <Progress value={60} className="h-2" />
          <p className="text-xs text-muted-foreground mt-1.5">
            2 more topics to reach today's goal!
          </p>
        </div>

        {/* Daily Question */}
        <div className="bg-gradient-to-br from-secondary/90 to-secondary text-white rounded-xl p-4 shadow-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold bg-white/20 rounded-full px-2.5 py-1">
              📚 Daily Question
            </span>
            <Badge variant="secondary" className="text-xs">
              {selectedExam} Exam
            </Badge>
          </div>
          <p className="text-sm font-medium leading-relaxed">{qText}</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {q.options.map((opt, i) => (
              <button
                type="button"
                key={opt}
                onClick={() => setShowAnswer(true)}
                className={`text-left p-2.5 rounded-lg text-xs font-medium transition-all ${
                  showAnswer && i === q.answer
                    ? "bg-green-400/30 border border-green-400/50"
                    : "bg-white/10 hover:bg-white/20"
                }`}
              >
                <span className="font-bold mr-1">
                  {["A", "B", "C", "D"][i]})
                </span>{" "}
                {opt}
              </button>
            ))}
          </div>
          {!showAnswer && (
            <button
              type="button"
              onClick={() => setShowAnswer(true)}
              className="mt-3 w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-semibold transition-all"
            >
              Reveal Answer
            </button>
          )}
          {showAnswer && (
            <p className="mt-2 text-xs text-green-300">Hint: {q.hint}</p>
          )}
        </div>

        {/* Subjects grid */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-display font-bold text-foreground">Subjects</h3>
            <button
              type="button"
              onClick={() => setCurrentScreen("subjects")}
              className="text-xs text-primary font-medium"
            >
              View All ›
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {subjects.slice(0, 6).map((subject, i) => (
              <button
                type="button"
                key={subject.id}
                onClick={() => {
                  setSelectedSubjectId(subject.id);
                  setCurrentScreen("subjects");
                }}
                className={`${subject.colorClass} rounded-xl p-3.5 text-white text-left active:scale-[0.97] transition-all shadow-card`}
                data-ocid={`subject.item.${i + 1}`}
              >
                <div className="text-2xl mb-2">{subject.icon}</div>
                <p className="text-xs font-bold leading-tight">
                  {subject.name}
                </p>
                <p className="text-white/70 text-[10px] mt-0.5 truncate">
                  {language === "bn"
                    ? subject.nameBn
                    : language === "hi"
                      ? subject.nameHi
                      : ""}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Social Media Posts */}
        <div>
          <h3 className="font-display font-bold text-foreground mb-3">
            📢 Daily Posts
          </h3>
          <div className="space-y-3">
            {socialPosts.map((post) => (
              <div
                key={post.platform}
                className="bg-card border border-border rounded-xl p-3.5 shadow-xs"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold flex items-center gap-1.5">
                    {post.icon} {post.platform}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {post.date}
                  </span>
                </div>
                <p className="text-xs text-foreground whitespace-pre-line leading-relaxed">
                  {language === "en"
                    ? post.content.en
                    : language === "bn"
                      ? post.content.bn
                      : post.content.hi}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-4" />
      </div>
    </div>
  );
}
