import { useApp } from "../context/AppContext";

const subjectScores = [
  { name: "General Intelligence", score: 72, color: "bg-primary" },
  { name: "English", score: 65, color: "bg-secondary" },
  { name: "Arithmetic", score: 48, color: "bg-green-500" },
  { name: "General Knowledge", score: 80, color: "bg-purple-500" },
  { name: "Current Affairs", score: 55, color: "bg-red-500" },
  { name: "Computer Knowledge", score: 90, color: "bg-teal-500" },
];

const statCards = [
  { label: "Tests Attempted", icon: "✏️", key: "tests" },
  { label: "Avg Score", icon: "📊", key: "avg" },
  { label: "Day Streak", icon: "🌟", key: "streak" },
  { label: "Study Time", icon: "⏱", key: "time" },
];

export default function DashboardScreen() {
  const { user, testResults, purchasedResources, language } = useApp();

  const weakAreas = subjectScores.filter((s) => s.score < 60);
  const avgScore = Math.round(
    subjectScores.reduce((sum, s) => sum + s.score, 0) / subjectScores.length,
  );
  const langName =
    language === "en" ? "English" : language === "bn" ? "বাংলা" : "हिन्দী";

  const statValues: Record<string, string | number> = {
    tests: testResults.length + 9,
    avg: `${avgScore}%`,
    streak: "5 days 🔥",
    time: "14h",
  };

  return (
    <div className="flex flex-col">
      <div className="bg-gradient-to-r from-secondary to-secondary/80 text-white px-4 pt-10 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
            {user?.name?.[0] ?? "S"}
          </div>
          <div>
            <h2 className="font-display text-lg font-bold">
              {user?.name ?? "Student"}
            </h2>
            {user?.mobile && (
              <p className="text-white/70 text-sm">+91 {user.mobile}</p>
            )}
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs bg-white/20 rounded-full px-2 py-0.5">
                {langName}
              </span>
              <span className="text-xs text-white/60">
                Joined: {user?.joinedDate}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-5">
        <div className="grid grid-cols-2 gap-3">
          {statCards.map((stat) => (
            <div
              key={stat.key}
              className="bg-card border border-border rounded-xl p-3.5 shadow-xs"
            >
              <p className="text-lg">{stat.icon}</p>
              <p className="text-xl font-bold text-foreground mt-1">
                {statValues[stat.key]}
              </p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-4 shadow-xs">
          <h3 className="font-semibold text-foreground mb-3">
            Subject-wise Performance
          </h3>
          <div className="space-y-2.5">
            {subjectScores.map((s) => (
              <div key={s.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground truncate max-w-[60%]">
                    {s.name}
                  </span>
                  <span
                    className={`font-semibold ${s.score < 60 ? "text-red-500" : "text-foreground"}`}
                  >
                    {s.score}%
                  </span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${s.color} rounded-full transition-all duration-700`}
                    style={{ width: `${s.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {weakAreas.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <h3 className="font-semibold text-red-700 mb-2">🚨 Weak Areas</h3>
            <div className="space-y-2">
              {weakAreas.map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <span className="text-sm text-red-600">{s.name}</span>
                  <span className="text-sm font-bold text-red-700">
                    {s.score}%
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-red-500 mt-2">
              Focus on these subjects to improve your score
            </p>
          </div>
        )}

        <div className="bg-card border border-border rounded-xl p-4 shadow-xs">
          <h3 className="font-semibold text-foreground mb-3">Recent Tests</h3>
          {testResults.length === 0 ? (
            <p
              className="text-sm text-muted-foreground text-center py-4"
              data-ocid="dashboard.tests.empty_state"
            >
              No tests attempted yet
            </p>
          ) : (
            <div className="space-y-2">
              {testResults.slice(0, 5).map((r) => (
                <div
                  key={r.testId}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {r.testName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {r.date.toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <div
                    className={`text-sm font-bold ${(r.score / r.total) >= 0.6 ? "text-green-600" : "text-red-500"}`}
                  >
                    {r.score}/{r.total}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-card border border-border rounded-xl p-4 shadow-xs">
          <h3 className="font-semibold text-foreground mb-3">
            Purchase History
          </h3>
          {purchasedResources.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No purchases yet
            </p>
          ) : (
            <div className="space-y-2">
              {purchasedResources.map((p, i) => (
                <div
                  key={`${p.subtopicId}-${p.resourceType}-${i}`}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground capitalize">
                      {p.resourceType.replace(/-/g, " ")}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.subtopicId.replace(/-/g, " ")}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-primary">
                    ₹{p.price}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="text-center py-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            <a
              href="mailto:careinstitution2006@gmail.com"
              className="text-primary"
            >
              careinstitution2006@gmail.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
