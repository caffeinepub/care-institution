import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

export type Language = "en" | "bn" | "hi";
export type Screen =
  | "splash"
  | "language"
  | "login"
  | "register"
  | "home"
  | "subjects"
  | "tests"
  | "dashboard"
  | "subtopic"
  | "mocktest";

export interface AppUser {
  name: string;
  mobile: string;
  language: Language;
  isGuest: boolean;
  isAdmin: boolean;
  joinedDate: string;
}

export interface PurchasedResource {
  subtopicId: string;
  resourceType: string;
  purchasedAt: Date;
  price: number;
}

export interface TestResult {
  testId: string;
  testName: string;
  score: number;
  total: number;
  date: Date;
  subject: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (l: Language) => void;
  user: AppUser | null;
  setUser: (u: AppUser | null) => void;
  currentScreen: Screen;
  setCurrentScreen: (s: Screen) => void;
  selectedSubjectId: string | null;
  setSelectedSubjectId: (id: string | null) => void;
  selectedChapterId: string | null;
  setSelectedChapterId: (id: string | null) => void;
  selectedSubchapterId: string | null;
  setSelectedSubchapterId: (id: string | null) => void;
  selectedTopicId: string | null;
  setSelectedTopicId: (id: string | null) => void;
  selectedSubtopicId: string | null;
  setSelectedSubtopicId: (id: string | null) => void;
  purchasedResources: PurchasedResource[];
  addPurchase: (p: PurchasedResource) => void;
  testResults: TestResult[];
  addTestResult: (r: TestResult) => void;
  activeTestId: string | null;
  setActiveTestId: (id: string | null) => void;
  selectedExam: string;
  setSelectedExam: (e: string) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");
  const [user, setUser] = useState<AppUser | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>("splash");
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(
    null,
  );
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(
    null,
  );
  const [selectedSubchapterId, setSelectedSubchapterId] = useState<
    string | null
  >(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedSubtopicId, setSelectedSubtopicId] = useState<string | null>(
    null,
  );
  const [purchasedResources, setPurchasedResources] = useState<
    PurchasedResource[]
  >([
    {
      subtopicId: "synonym-analogy",
      resourceType: "pdf",
      purchasedAt: new Date(),
      price: 3,
    },
  ]);
  const [testResults, setTestResults] = useState<TestResult[]>([
    {
      testId: "t1",
      testName: "Synonym Analogy Test",
      score: 4,
      total: 5,
      date: new Date(Date.now() - 86400000),
      subject: "General Intelligence",
    },
    {
      testId: "t2",
      testName: "Grammar Basics Test",
      score: 3,
      total: 5,
      date: new Date(Date.now() - 172800000),
      subject: "English",
    },
    {
      testId: "t3",
      testName: "Number System Test",
      score: 2,
      total: 5,
      date: new Date(Date.now() - 259200000),
      subject: "Arithmetic",
    },
  ]);
  const [activeTestId, setActiveTestId] = useState<string | null>(null);
  const [selectedExam, setSelectedExam] = useState("All");

  const addPurchase = (p: PurchasedResource) => {
    setPurchasedResources((prev) => [...prev, p]);
  };

  const addTestResult = (r: TestResult) => {
    setTestResults((prev) => [r, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        user,
        setUser,
        currentScreen,
        setCurrentScreen,
        selectedSubjectId,
        setSelectedSubjectId,
        selectedChapterId,
        setSelectedChapterId,
        selectedSubchapterId,
        setSelectedSubchapterId,
        selectedTopicId,
        setSelectedTopicId,
        selectedSubtopicId,
        setSelectedSubtopicId,
        purchasedResources,
        addPurchase,
        testResults,
        addTestResult,
        activeTestId,
        setActiveTestId,
        selectedExam,
        setSelectedExam,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
