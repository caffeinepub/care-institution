import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import PaymentModal from "../components/PaymentModal";
import { useApp } from "../context/AppContext";
import { type TestCard, testCards } from "../data/mockData";

function TestCardView({
  test,
  onStart,
  onBuy,
}: { test: TestCard; onStart: () => void; onBuy: () => void }) {
  const diffColor =
    test.difficulty === "Easy"
      ? "bg-green-100 text-green-700"
      : test.difficulty === "Medium"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-red-100 text-red-700";
  return (
    <div className="bg-card border border-border rounded-xl p-4 shadow-xs">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1">
          <p className="font-semibold text-foreground text-sm leading-tight">
            {test.name}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">{test.subject}</p>
        </div>
        <Badge className={`${diffColor} border-0 text-xs flex-shrink-0`}>
          {test.difficulty}
        </Badge>
      </div>
      <div className="flex gap-3 text-xs text-muted-foreground mb-3">
        <span>📝 {test.questions} Qs</span>
        <span>⏱ {test.duration}</span>
        <span>👥 {test.attempts} attempts</span>
      </div>
      <div className="flex items-center justify-between">
        <div>
          {test.isFree ? (
            <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
              FREE
            </span>
          ) : (
            <span className="text-sm font-bold text-primary">
              ₹{test.price}
            </span>
          )}
        </div>
        {test.isFree ? (
          <Button
            size="sm"
            className="bg-primary text-white text-xs h-8"
            onClick={onStart}
            data-ocid="test.start_button"
          >
            Start Test
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="border-primary text-primary text-xs h-8"
            onClick={onBuy}
            data-ocid="test.start_button"
          >
            Buy ₹{test.price}
          </Button>
        )}
      </div>
    </div>
  );
}

export default function TestsScreen() {
  const { setCurrentScreen, setActiveTestId, purchasedResources, addPurchase } =
    useApp();
  const [payModal, setPayModal] = useState<{
    open: boolean;
    test: TestCard | null;
  }>({ open: false, test: null });

  const byType = (type: TestCard["type"]) =>
    testCards.filter((t) => t.type === type);

  const handleStart = (test: TestCard) => {
    setActiveTestId(test.id);
    setCurrentScreen("mocktest");
  };

  const handleBuy = (test: TestCard) => {
    setPayModal({ open: true, test });
  };

  const isPurchased = (test: TestCard) => {
    return (
      test.isFree ||
      purchasedResources.some((p) => p.resourceType === `test-${test.id}`)
    );
  };

  const handlePaySuccess = () => {
    if (!payModal.test) return;
    addPurchase({
      subtopicId: "tests",
      resourceType: `test-${payModal.test.id}`,
      purchasedAt: new Date(),
      price: payModal.test.price,
    });
  };

  return (
    <div className="flex flex-col">
      <div className="bg-background border-b border-border px-4 pt-10 pb-3">
        <h2 className="font-display text-xl font-bold text-foreground">
          Mock Tests
        </h2>
        <p className="text-sm text-muted-foreground">
          Practice with exam-style questions
        </p>
      </div>

      <div className="flex-1 p-4">
        <Tabs defaultValue="subtopic">
          <TabsList className="w-full grid grid-cols-4 h-9 mb-4">
            <TabsTrigger
              value="subtopic"
              className="text-[10px]"
              data-ocid="tests.subtopic_tab"
            >
              Subtopic
            </TabsTrigger>
            <TabsTrigger
              value="topic"
              className="text-[10px]"
              data-ocid="tests.topic_tab"
            >
              Topic
            </TabsTrigger>
            <TabsTrigger
              value="chapter"
              className="text-[10px]"
              data-ocid="tests.chapter_tab"
            >
              Chapter
            </TabsTrigger>
            <TabsTrigger
              value="full"
              className="text-[10px]"
              data-ocid="tests.full_tab"
            >
              Full
            </TabsTrigger>
          </TabsList>

          {(["subtopic", "topic", "chapter", "full"] as const).map((type) => (
            <TabsContent key={type} value={type} className="space-y-3 mt-0">
              {byType(type).map((test) => (
                <TestCardView
                  key={test.id}
                  test={{ ...test, isFree: isPurchased(test) }}
                  onStart={() => handleStart(test)}
                  onBuy={() => handleBuy(test)}
                />
              ))}
              {byType(type).length === 0 && (
                <div
                  className="text-center py-10"
                  data-ocid="tests.empty_state"
                >
                  <p className="text-4xl mb-2">✏️</p>
                  <p className="text-muted-foreground text-sm">
                    No tests available yet
                  </p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>

      <PaymentModal
        open={payModal.open}
        onClose={() => setPayModal({ open: false, test: null })}
        resourceName={payModal.test?.name ?? ""}
        price={payModal.test?.price ?? 0}
        onSuccess={handlePaySuccess}
      />
    </div>
  );
}
