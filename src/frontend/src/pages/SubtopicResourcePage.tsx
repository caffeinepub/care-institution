import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import PaymentModal from "../components/PaymentModal";
import { useApp } from "../context/AppContext";
import { subjects } from "../data/mockData";

const resources = [
  {
    id: "mindmap",
    label: "Mind Map",
    icon: "🗺️",
    price: 1,
    isFreeDefault: false,
    ocid: "subtopic.resource.mindmap_button",
  },
  {
    id: "slide",
    label: "Slide Deck",
    icon: "📊",
    price: 2,
    isFreeDefault: false,
    ocid: "subtopic.resource.slide_button",
  },
  {
    id: "pdf",
    label: "PDF Notes",
    icon: "📄",
    price: 3,
    isFreeDefault: true,
    ocid: "subtopic.resource.pdf_button",
  },
  {
    id: "audio",
    label: "Audio Lecture",
    icon: "🎧",
    price: 3,
    isFreeDefault: false,
    ocid: "subtopic.resource.audio_button",
  },
  {
    id: "video",
    label: "Video Lecture",
    icon: "🎤",
    price: 5,
    isFreeDefault: false,
    ocid: "subtopic.resource.video_button",
  },
  {
    id: "mocktest",
    label: "Mock Test",
    icon: "✏️",
    price: 2,
    isFreeDefault: false,
    ocid: "subtopic.resource.test_button",
  },
];

const mockVideoResults = [
  {
    title: "Synonym Analogy - Complete Explanation | SSC CGL 2025",
    channel: "Adda247",
    views: "2.3L views",
    duration: "18:45",
  },
  {
    title: "Analogy Tricks for Competitive Exams | Railway NTPC",
    channel: "Study IQ",
    views: "1.8L views",
    duration: "22:10",
  },
  {
    title: "Word Analogy Questions | IBPS PO | Reasoning",
    channel: "Unacademy SSC",
    views: "95K views",
    duration: "15:30",
  },
];

export default function SubtopicResourcePage() {
  const {
    selectedSubtopicId,
    selectedSubjectId,
    purchasedResources,
    addPurchase,
    setCurrentScreen,
    setActiveTestId,
    language,
  } = useApp();
  const [payModal, setPayModal] = useState<{
    open: boolean;
    resource: (typeof resources)[0] | null;
  }>({ open: false, resource: null });
  const [showVideos, setShowVideos] = useState(false);

  const subject = subjects.find((s) => s.id === selectedSubjectId);
  let subtopicName = selectedSubtopicId ?? "Subtopic";

  // Find the subtopic name using for...of
  if (subject) {
    outer: for (const c of subject.chapters) {
      for (const sc of c.subchapters) {
        for (const t of sc.topics) {
          for (const st of t.subtopics) {
            if (st.id === selectedSubtopicId) {
              subtopicName = st.name;
              break outer;
            }
          }
        }
      }
    }
  }

  const isUnlocked = (resourceId: string) => {
    const res = resources.find((r) => r.id === resourceId);
    if (res?.isFreeDefault) return true;
    return purchasedResources.some(
      (p) =>
        p.subtopicId === selectedSubtopicId && p.resourceType === resourceId,
    );
  };

  const handleBuyNow = (resource: (typeof resources)[0]) => {
    setPayModal({ open: true, resource });
  };

  const handlePaySuccess = () => {
    if (!payModal.resource) return;
    addPurchase({
      subtopicId: selectedSubtopicId ?? "",
      resourceType: payModal.resource.id,
      purchasedAt: new Date(),
      price: payModal.resource.price,
    });
    if (payModal.resource.id === "mocktest") {
      setActiveTestId("synonym-analogy-test");
      setCurrentScreen("mocktest");
    }
  };

  const langLabel = { en: "EN", bn: "BN", hi: "HI" }[language];

  return (
    <div className="flex flex-col">
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white px-4 pt-10 pb-5">
        <button
          type="button"
          onClick={() => setCurrentScreen("subjects")}
          className="flex items-center gap-1 text-white/70 text-sm mb-3"
        >
          ← Back
        </button>
        <div className="flex items-start justify-between">
          <div>
            <Badge className="bg-white/20 text-white border-0 text-xs mb-2">
              {subject?.name ?? "Subject"}
            </Badge>
            <h2 className="font-display text-xl font-bold leading-tight">
              {subtopicName}
            </h2>
          </div>
          <Badge className="bg-white/20 text-white border-0">{langLabel}</Badge>
        </div>
        <p className="text-white/60 text-xs mt-1">
          Select a resource to start learning
        </p>
      </div>

      <div className="flex-1 p-4 space-y-3">
        {resources.map((resource) => {
          const unlocked = isUnlocked(resource.id);
          return (
            <div
              key={resource.id}
              className={`bg-card border rounded-xl p-4 shadow-xs transition-all ${
                unlocked ? "border-primary/30 bg-primary/5" : "border-border"
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${
                      unlocked ? "bg-primary/20" : "bg-muted"
                    }`}
                  >
                    {resource.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {resource.label}
                    </p>
                    <p
                      className={`text-xs ${unlocked ? "text-primary font-medium" : "text-muted-foreground"}`}
                    >
                      {unlocked ? "Unlocked ✓" : `₹${resource.price}`}
                    </p>
                  </div>
                </div>
                {unlocked ? (
                  <Button
                    size="sm"
                    className="bg-primary text-white text-xs h-8"
                    onClick={() => {
                      if (resource.id === "video") setShowVideos(!showVideos);
                      else if (resource.id === "mocktest") {
                        setActiveTestId("st1");
                        setCurrentScreen("mocktest");
                      }
                    }}
                    data-ocid={resource.ocid}
                  >
                    {resource.id === "video"
                      ? "Watch Video"
                      : resource.id === "mocktest"
                        ? "Start Test"
                        : "Open"}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-primary text-primary text-xs h-8 font-semibold"
                    onClick={() => handleBuyNow(resource)}
                    data-ocid={resource.ocid}
                  >
                    Buy ₹{resource.price}
                  </Button>
                )}
              </div>

              {unlocked && resource.id === "pdf" && (
                <div className="mt-3 p-3 bg-background rounded-lg border border-border text-xs text-muted-foreground leading-relaxed">
                  <p className="font-semibold text-foreground mb-1">
                    📚 {subtopicName} — Study Notes
                  </p>
                  <p>
                    {language === "bn"
                      ? "সমার্থক সাদৃশ্য হল যখন দুটি কিন্তু শব্দ একই অর্থ বহন করে..."
                      : language === "hi"
                        ? "समानार्थक सादृश्य तब होता है जब दो शब्द समान अर्थ रखते हैं..."
                        : "Synonym analogy involves identifying pairs of words that have the same relationship. For example: Happy:Joyful :: Sad:Sorrowful. Key tips: Look for synonymous pairs, check all options before answering, common synonym pairs in SSC exams..."}
                  </p>
                </div>
              )}

              {unlocked && resource.id === "video" && showVideos && (
                <div className="mt-3 space-y-2">
                  <p className="text-xs text-muted-foreground">
                    Top YouTube results for &ldquo;{subtopicName}&rdquo;:
                  </p>
                  {mockVideoResults.map((v) => (
                    <div
                      key={v.title}
                      className="flex gap-2.5 p-2.5 bg-background rounded-lg border border-border"
                    >
                      <div className="w-16 h-10 bg-gradient-to-br from-red-400 to-red-600 rounded flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xl">▶</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium text-foreground line-clamp-2 leading-tight">
                          {v.title}
                        </p>
                        <p className="text-[10px] text-muted-foreground mt-0.5">
                          {v.channel} • {v.views} • {v.duration}
                        </p>
                      </div>
                      <a
                        href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${subtopicName} SSC exam`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-shrink-0 text-xs bg-red-500 text-white px-2 py-1 rounded self-center"
                      >
                        Watch
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <PaymentModal
        open={payModal.open}
        onClose={() => setPayModal({ open: false, resource: null })}
        resourceName={`${payModal.resource?.label} — ${subtopicName}`}
        price={payModal.resource?.price ?? 0}
        onSuccess={handlePaySuccess}
      />
    </div>
  );
}
