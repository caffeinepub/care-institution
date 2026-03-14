import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import {
  type Chapter,
  type Subchapter,
  type Subject,
  type Subtopic,
  type Topic,
  subjects,
} from "../data/mockData";

type Level = "subjects" | "chapters" | "subchapters" | "topics" | "subtopics";

interface BreadcrumbItem {
  label: string;
  level: Level;
}

export default function SubjectsScreen() {
  const {
    selectedSubjectId,
    setSelectedSubjectId,
    selectedChapterId,
    setSelectedChapterId,
    selectedSubchapterId,
    setSelectedSubchapterId,
    selectedTopicId,
    setSelectedTopicId,
    setSelectedSubtopicId,
    setCurrentScreen,
  } = useApp();

  const [level, setLevel] = useState<Level>("subjects");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedSubjectId) setLevel("chapters");
  }, [selectedSubjectId]);

  const subject = subjects.find((s) => s.id === selectedSubjectId);
  const chapter = subject?.chapters.find((c) => c.id === selectedChapterId);
  const subchapter = chapter?.subchapters.find(
    (sc) => sc.id === selectedSubchapterId,
  );
  const topic = subchapter?.topics.find((t) => t.id === selectedTopicId);

  const navigate = (target: Level) => {
    setLoading(true);
    setTimeout(() => {
      setLevel(target);
      setLoading(false);
    }, 400);
  };

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const crumbs: BreadcrumbItem[] = [{ label: "Subjects", level: "subjects" }];
    if (subject) crumbs.push({ label: subject.name, level: "chapters" });
    if (chapter) crumbs.push({ label: chapter.name, level: "subchapters" });
    if (subchapter) crumbs.push({ label: subchapter.name, level: "topics" });
    if (topic) crumbs.push({ label: topic.name, level: "subtopics" });
    return crumbs;
  };

  const handleBreadcrumb = (target: Level) => {
    if (target === "subjects") {
      setSelectedSubjectId(null);
      setSelectedChapterId(null);
      setSelectedSubchapterId(null);
      setSelectedTopicId(null);
    } else if (target === "chapters") {
      setSelectedChapterId(null);
      setSelectedSubchapterId(null);
      setSelectedTopicId(null);
    } else if (target === "subchapters") {
      setSelectedSubchapterId(null);
      setSelectedTopicId(null);
    } else if (target === "topics") {
      setSelectedTopicId(null);
    }
    navigate(target);
  };

  const selectSubject = (s: Subject) => {
    setSelectedSubjectId(s.id);
    setSelectedChapterId(null);
    setSelectedSubchapterId(null);
    setSelectedTopicId(null);
    navigate("chapters");
  };
  const selectChapter = (c: Chapter) => {
    setSelectedChapterId(c.id);
    setSelectedSubchapterId(null);
    setSelectedTopicId(null);
    navigate("subchapters");
  };
  const selectSubchapter = (sc: Subchapter) => {
    setSelectedSubchapterId(sc.id);
    setSelectedTopicId(null);
    navigate("topics");
  };
  const selectTopic = (t: Topic) => {
    setSelectedTopicId(t.id);
    navigate("subtopics");
  };
  const selectSubtopic = (st: Subtopic) => {
    setSelectedSubtopicId(st.id);
    setCurrentScreen("subtopic");
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="flex flex-col">
      <div className="bg-background border-b border-border px-4 pt-10 pb-3 sticky top-0 z-10">
        <h2 className="font-display text-lg font-bold text-foreground">
          Study Material
        </h2>
        <div className="flex items-center gap-1 mt-2 overflow-x-auto scrollbar-hide">
          {breadcrumbs.map((crumb, i) => (
            <div
              key={crumb.level}
              className="flex items-center gap-1 flex-shrink-0"
            >
              {i > 0 && (
                <span className="text-muted-foreground text-xs">›</span>
              )}
              <button
                type="button"
                onClick={() => handleBreadcrumb(crumb.level)}
                className={`text-xs px-2 py-1 rounded-md transition-colors ${
                  i === breadcrumbs.length - 1
                    ? "text-primary font-semibold bg-primary/10"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {crumb.label.length > 15
                  ? `${crumb.label.slice(0, 15)}…`
                  : crumb.label}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 p-4">
        {loading ? (
          <div className="space-y-3" data-ocid="subjects.loading_state">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : (
          <>
            {level === "subjects" && (
              <div className="grid grid-cols-2 gap-3 animate-fade-in">
                {subjects.map((s, i) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => selectSubject(s)}
                    className={`${s.colorClass} rounded-xl p-4 text-white text-left active:scale-[0.97] transition-all shadow-card`}
                    data-ocid={`subject.item.${i + 1}`}
                  >
                    <div className="text-3xl mb-2">{s.icon}</div>
                    <p className="text-sm font-bold leading-tight">{s.name}</p>
                    <p className="text-white/60 text-[10px] mt-1">
                      {s.chapters.length} chapters
                    </p>
                  </button>
                ))}
              </div>
            )}

            {level === "chapters" && subject && (
              <div className="space-y-2 animate-fade-in">
                <p className="text-xs text-muted-foreground mb-3">
                  {subject.chapters.length} chapters in {subject.name}
                </p>
                {subject.chapters.map((c, i) => (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => selectChapter(c)}
                    className="w-full flex items-center gap-3 bg-card border border-border rounded-xl p-4 text-left hover:border-primary/50 hover:bg-primary/5 transition-all active:scale-[0.99]"
                    data-ocid={`chapter.item.${i + 1}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-base">
                      {subject.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground text-sm">
                        {c.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {c.subchapters.length} subchapters
                      </p>
                    </div>
                    <span className="text-muted-foreground">›</span>
                  </button>
                ))}
              </div>
            )}

            {level === "subchapters" && chapter && (
              <div className="space-y-2 animate-fade-in">
                <p className="text-xs text-muted-foreground mb-3">
                  {chapter.subchapters.length} subchapters in {chapter.name}
                </p>
                {chapter.subchapters.map((sc, i) => (
                  <button
                    type="button"
                    key={sc.id}
                    onClick={() => selectSubchapter(sc)}
                    className="w-full flex items-center gap-3 bg-card border border-border rounded-xl p-4 text-left hover:border-primary/50 hover:bg-primary/5 transition-all active:scale-[0.99]"
                    data-ocid={`subchapter.item.${i + 1}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center text-base">
                      📖
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground text-sm">
                        {sc.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {sc.topics.length} topics
                      </p>
                    </div>
                    <span className="text-muted-foreground">›</span>
                  </button>
                ))}
              </div>
            )}

            {level === "topics" && subchapter && (
              <div className="space-y-2 animate-fade-in">
                <p className="text-xs text-muted-foreground mb-3">
                  {subchapter.topics.length} topics in {subchapter.name}
                </p>
                {subchapter.topics.map((t, i) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => selectTopic(t)}
                    className="w-full flex items-center gap-3 bg-card border border-border rounded-xl p-4 text-left hover:border-primary/50 hover:bg-primary/5 transition-all active:scale-[0.99]"
                    data-ocid={`topic.item.${i + 1}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center text-base">
                      📌
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground text-sm">
                        {t.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t.subtopics.length} subtopics
                      </p>
                    </div>
                    <span className="text-muted-foreground">›</span>
                  </button>
                ))}
              </div>
            )}

            {level === "subtopics" && topic && (
              <div className="space-y-2 animate-fade-in">
                <p className="text-xs text-muted-foreground mb-3">
                  {topic.subtopics.length} subtopics in {topic.name}
                </p>
                {topic.subtopics.map((st, i) => (
                  <button
                    type="button"
                    key={st.id}
                    onClick={() => selectSubtopic(st)}
                    className="w-full flex items-center gap-3 bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20 rounded-xl p-4 text-left hover:border-primary hover:bg-primary/10 transition-all active:scale-[0.99]"
                    data-ocid={`subtopic.item.${i + 1}`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-base">
                      ⭐
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground text-sm">
                        {st.name}
                      </p>
                      <p className="text-xs text-primary font-medium">
                        6 resources available
                      </p>
                    </div>
                    <span className="text-primary font-bold">›</span>
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
