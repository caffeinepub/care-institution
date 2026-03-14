import { type Screen, useApp } from "../context/AppContext";

const navItems: {
  icon: string;
  label: string;
  screen: Screen;
  ocid: string;
}[] = [
  { icon: "🏠", label: "Home", screen: "home", ocid: "nav.home_tab" },
  {
    icon: "📚",
    label: "Subjects",
    screen: "subjects",
    ocid: "nav.subjects_tab",
  },
  { icon: "✏️", label: "Tests", screen: "tests", ocid: "nav.tests_tab" },
  {
    icon: "📊",
    label: "Dashboard",
    screen: "dashboard",
    ocid: "nav.dashboard_tab",
  },
];

export default function BottomNav() {
  const { currentScreen, setCurrentScreen } = useApp();

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-card border-t border-border z-50">
      <div className="flex">
        {navItems.map((item) => (
          <button
            type="button"
            key={item.screen}
            onClick={() => setCurrentScreen(item.screen)}
            className={`flex-1 flex flex-col items-center py-3 gap-0.5 transition-colors ${
              currentScreen === item.screen
                ? "text-primary"
                : "text-muted-foreground"
            }`}
            data-ocid={item.ocid}
          >
            <span className="text-xl">{item.icon}</span>
            <span
              className={`text-[10px] font-medium ${
                currentScreen === item.screen
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
