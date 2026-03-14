import { Toaster } from "@/components/ui/sonner";
import BottomNav from "./components/BottomNav";
import { AppProvider, useApp } from "./context/AppContext";
import AdminPanel from "./pages/AdminPanel";
import DashboardScreen from "./pages/DashboardScreen";
import HomeScreen from "./pages/HomeScreen";
import LanguageSelector from "./pages/LanguageSelector";
import LoginScreen from "./pages/LoginScreen";
import MockTestScreen from "./pages/MockTestScreen";
import RegisterScreen from "./pages/RegisterScreen";
import SplashScreen from "./pages/SplashScreen";
import SubjectsScreen from "./pages/SubjectsScreen";
import SubtopicResourcePage from "./pages/SubtopicResourcePage";
import TestsScreen from "./pages/TestsScreen";

const MAIN_SCREENS = new Set([
  "home",
  "subjects",
  "tests",
  "dashboard",
  "subtopic",
  "mocktest",
]);

function AppRouter() {
  const { currentScreen, user } = useApp();

  // Check for admin hash
  const isAdmin =
    user?.isAdmin &&
    typeof window !== "undefined" &&
    window.location.hash === "#admin";

  if (isAdmin) return <AdminPanel />;

  const showBottomNav =
    user && MAIN_SCREENS.has(currentScreen) && currentScreen !== "mocktest";

  return (
    <div className="bg-background min-h-screen">
      <div className="mobile-container">
        <div className={showBottomNav ? "bottom-nav-safe" : ""}>
          {currentScreen === "splash" && <SplashScreen />}
          {currentScreen === "language" && <LanguageSelector />}
          {currentScreen === "login" && <LoginScreen />}
          {currentScreen === "register" && <RegisterScreen />}
          {currentScreen === "home" && user && <HomeScreen />}
          {currentScreen === "subjects" && user && <SubjectsScreen />}
          {currentScreen === "subtopic" && user && <SubtopicResourcePage />}
          {currentScreen === "tests" && user && <TestsScreen />}
          {currentScreen === "mocktest" && user && <MockTestScreen />}
          {currentScreen === "dashboard" && user && <DashboardScreen />}
        </div>
        {showBottomNav && <BottomNav />}
      </div>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
