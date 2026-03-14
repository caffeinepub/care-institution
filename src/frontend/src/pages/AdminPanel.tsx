import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import { toast } from "sonner";
import { useApp } from "../context/AppContext";

const studentGrowth = [
  { month: "Oct", students: 312, height: 45 },
  { month: "Nov", students: 487, height: 62 },
  { month: "Dec", students: 623, height: 78 },
  { month: "Jan", students: 834, height: 88 },
  { month: "Feb", students: 1089, height: 95 },
  { month: "Mar", students: 1247, height: 100 },
];

const initialPrices = [
  { type: "Mind Map", icon: "🗺️", price: 1 },
  { type: "Slide Deck", icon: "📊", price: 2 },
  { type: "PDF Notes", icon: "📄", price: 3 },
  { type: "Audio Lecture", icon: "🎧", price: 3 },
  { type: "Video Lecture", icon: "🎤", price: 5 },
  { type: "Subtopic Test", icon: "✏️", price: 2 },
  { type: "Chapter Test", icon: "📝", price: 10 },
  { type: "Full Mock Test", icon: "🎯", price: 15 },
];

const aiJobs = [
  {
    id: "JOB-001",
    type: "Questions",
    target: "Synonym Analogy",
    status: "done",
    createdAt: "2025-03-14 09:00",
  },
  {
    id: "JOB-002",
    type: "PDF Notes",
    target: "Types of Nouns",
    status: "processing",
    createdAt: "2025-03-14 10:30",
  },
  {
    id: "JOB-003",
    type: "Mind Map",
    target: "Number System",
    status: "pending",
    createdAt: "2025-03-14 11:00",
  },
  {
    id: "JOB-004",
    type: "Questions",
    target: "Indian History",
    status: "done",
    createdAt: "2025-03-13 15:00",
  },
];

const topStudents = [
  { name: "Priya Sharma", mobile: "98765****", tests: 24, avgScore: 87 },
  { name: "Rahul Kumar", mobile: "87654****", tests: 21, avgScore: 82 },
  { name: "Anjali Das", mobile: "76543****", tests: 18, avgScore: 79 },
  { name: "Suresh Roy", mobile: "65432****", tests: 16, avgScore: 76 },
  { name: "Meena Patel", mobile: "54321****", tests: 14, avgScore: 74 },
];

const socialPlatforms = [
  { id: "facebook", name: "Facebook", icon: "📘" },
  { id: "instagram", name: "Instagram", icon: "📸" },
  { id: "telegram", name: "Telegram", icon: "✈️" },
  { id: "whatsapp", name: "WhatsApp", icon: "📱" },
  { id: "twitter", name: "X (Twitter)", icon: "🐦" },
];

const contentSubjects = [
  "General Intelligence",
  "English",
  "Arithmetic & Quantitative Aptitude",
  "General Knowledge",
  "Current Affairs",
  "Computer Knowledge",
  "Static GK",
];

const overviewStats = [
  {
    label: "Total Students",
    value: "1,247",
    icon: "👥",
    color: "text-primary",
  },
  { label: "Tests Today", value: "89", icon: "✏️", color: "text-secondary" },
  {
    label: "Revenue Today",
    value: "₹342",
    icon: "💰",
    color: "text-green-600",
  },
  { label: "Active Now", value: "23", icon: "🟢", color: "text-teal-600" },
];

const subjectAttempts = [
  { subject: "General Intelligence", attempts: 2340, revenue: 4680 },
  { subject: "English", attempts: 1890, revenue: 3780 },
  { subject: "Arithmetic", attempts: 1450, revenue: 2900 },
  { subject: "General Knowledge", attempts: 1230, revenue: 2460 },
  { subject: "Current Affairs", attempts: 980, revenue: 1960 },
];

const revenueStats = [
  { label: "Total Revenue", value: "₹15,780", icon: "💰" },
  { label: "Avg Revenue/Student", value: "₹12.6", icon: "📊" },
  { label: "Premium Students", value: "634", icon: "⭐" },
];

const recentPosts = [
  {
    platform: "Facebook",
    content: "Daily Practice Q posted",
    date: "Mar 14, 9:00 AM",
    status: "Posted",
  },
  {
    platform: "Instagram",
    content: "GK Flashcard posted",
    date: "Mar 14, 10:00 AM",
    status: "Posted",
  },
  {
    platform: "Telegram",
    content: "Current Affairs Flash",
    date: "Mar 14, 11:00 AM",
    status: "Posted",
  },
];

const aiGenerateTypes = ["Questions", "PDF Notes", "Mind Map"];

export default function AdminPanel() {
  const { setCurrentScreen, user } = useApp();
  const [prices, setPrices] = useState(initialPrices.map((p) => ({ ...p })));
  const [enabledPlatforms, setEnabledPlatforms] = useState<string[]>([
    "facebook",
    "instagram",
    "telegram",
    "whatsapp",
  ]);
  const [generatingJob, setGeneratingJob] = useState<string | null>(null);

  const handleSavePrices = () => toast.success("Prices updated successfully!");
  const handleGenerate = (type: string) => {
    setGeneratingJob(type);
    setTimeout(() => {
      setGeneratingJob(null);
      toast.success(`${type} generation job queued!`);
    }, 1500);
  };
  const handleSchedulePost = () =>
    toast.success("Posts scheduled for tomorrow 9:00 AM");
  const handlePostNow = () =>
    toast.success("Posts sent to all selected platforms!");
  const togglePlatform = (id: string) => {
    setEnabledPlatforms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id],
    );
  };
  const statusColor = (s: string) =>
    s === "done"
      ? "bg-green-100 text-green-700"
      : s === "processing"
        ? "bg-yellow-100 text-yellow-700"
        : "bg-gray-100 text-gray-600";

  return (
    <div className="min-h-screen bg-background">
      {/* Admin header with logo + banner */}
      <div className="relative overflow-hidden">
        <img
          src="/assets/generated/care-institution-banner.dim_1200x400.jpg"
          alt="CARE Institution admin dashboard banner"
          className="w-full object-cover"
          style={{ maxHeight: 140 }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/80 to-secondary/50" />
        <div className="absolute inset-0 flex items-center justify-between px-6 pt-6 pb-4">
          <div className="flex items-center gap-3">
            {/* Logo pill on the banner */}
            <div className="bg-white/95 rounded-xl px-3 py-1.5 shadow-md">
              <img
                src="/assets/generated/care-institution-logo.dim_800x300.png"
                alt="CARE Institution"
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <p className="text-white/70 text-xs">Admin Dashboard</p>
              <p className="text-white font-semibold text-sm">
                Welcome, {user?.name ?? "Admin"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setCurrentScreen("home")}
            className="text-xs bg-white/20 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg hover:bg-white/30 transition-colors"
          >
            Exit Admin
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-6">
        <Tabs defaultValue="overview">
          <TabsList className="flex overflow-x-auto w-full mb-6 h-auto gap-1 bg-muted p-1">
            <TabsTrigger
              value="overview"
              className="flex-shrink-0 text-xs"
              data-ocid="admin.overview_tab"
            >
              📊 Overview
            </TabsTrigger>
            <TabsTrigger
              value="content"
              className="flex-shrink-0 text-xs"
              data-ocid="admin.content_tab"
            >
              📚 Content
            </TabsTrigger>
            <TabsTrigger
              value="pricing"
              className="flex-shrink-0 text-xs"
              data-ocid="admin.pricing_tab"
            >
              💰 Pricing
            </TabsTrigger>
            <TabsTrigger
              value="ai"
              className="flex-shrink-0 text-xs"
              data-ocid="admin.ai_tab"
            >
              🤖 AI
            </TabsTrigger>
            <TabsTrigger
              value="social"
              className="flex-shrink-0 text-xs"
              data-ocid="admin.social_tab"
            >
              📢 Social
            </TabsTrigger>
            <TabsTrigger
              value="analytics"
              className="flex-shrink-0 text-xs"
              data-ocid="admin.analytics_tab"
            >
              📈 Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {overviewStats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-card border border-border rounded-xl p-4 shadow-xs"
                >
                  <p className="text-2xl">{stat.icon}</p>
                  <p className={`text-2xl font-bold mt-1 ${stat.color}`}>
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="bg-card border border-border rounded-xl p-5 shadow-xs">
              <h3 className="font-semibold text-foreground mb-4">
                Student Growth (Last 6 Months)
              </h3>
              <div className="flex items-end gap-3 h-40">
                {studentGrowth.map((d) => (
                  <div
                    key={d.month}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="text-xs text-muted-foreground">
                      {d.students.toLocaleString()}
                    </span>
                    <div
                      className="w-full bg-primary/80 rounded-t-md transition-all duration-700"
                      style={{ height: `${d.height}%`, minHeight: 8 }}
                    />
                    <span className="text-xs font-medium text-foreground">
                      {d.month}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="content">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">
                  Subject & Chapter Management
                </h3>
                <Button
                  size="sm"
                  className="bg-primary text-white text-xs"
                  onClick={() => toast.info("Chapter editor opening...")}
                  data-ocid="admin.content.primary_button"
                >
                  + Add Chapter
                </Button>
              </div>
              {contentSubjects.map((subj, i) => (
                <div
                  key={subj}
                  className="bg-card border border-border rounded-xl p-4 shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground text-sm">
                      {subj}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs h-7"
                        onClick={() => toast.info(`Editing ${subj}...`)}
                        data-ocid={`admin.content.edit_button.${i + 1}`}
                      >
                        Edit
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs h-7 text-primary border-primary"
                        onClick={() =>
                          toast.info(`Adding chapter to ${subj}...`)
                        }
                      >
                        + Chapter
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="pricing">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">
                  Resource Pricing Control
                </h3>
                <Button
                  size="sm"
                  className="bg-primary text-white text-xs"
                  onClick={handleSavePrices}
                  data-ocid="admin.pricing.save_button"
                >
                  Save All
                </Button>
              </div>
              {prices.map((p, i) => (
                <div
                  key={p.type}
                  className="bg-card border border-border rounded-xl p-4 shadow-xs flex items-center gap-3"
                >
                  <span className="text-xl">{p.icon}</span>
                  <span className="flex-1 text-sm font-medium text-foreground">
                    {p.type}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">₹</span>
                    <Input
                      type="number"
                      min={1}
                      max={999}
                      value={p.price}
                      onChange={(e) => {
                        const newPrices = [...prices];
                        newPrices[i] = {
                          ...newPrices[i],
                          price: Number(e.target.value),
                        };
                        setPrices(newPrices);
                      }}
                      className="w-20 text-center text-sm h-8"
                      data-ocid={`admin.pricing.input.${i + 1}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ai">
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {aiGenerateTypes.map((type) => (
                  <Button
                    key={type}
                    className="h-auto py-3 flex-col gap-1 text-xs bg-primary text-white"
                    onClick={() => handleGenerate(type)}
                    disabled={generatingJob === type}
                    data-ocid={`admin.ai.${type.toLowerCase().replace(" ", "_")}_button`}
                  >
                    {generatingJob === type ? (
                      <span className="animate-pulse">Generating...</span>
                    ) : (
                      <>
                        <span className="text-lg">
                          {type === "Questions"
                            ? "💡"
                            : type === "PDF Notes"
                              ? "📄"
                              : "🗺️"}
                        </span>
                        <span>Generate {type}</span>
                      </>
                    )}
                  </Button>
                ))}
              </div>
              <h3 className="font-semibold text-foreground">AI Job Queue</h3>
              <div className="space-y-2">
                {aiJobs.map((job) => (
                  <div
                    key={job.id}
                    className="bg-card border border-border rounded-xl p-3.5 shadow-xs"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-muted-foreground">
                            {job.id}
                          </span>
                          <span className="text-sm font-semibold text-foreground">
                            {job.type}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {job.target} • {job.createdAt}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${statusColor(job.status)}`}
                      >
                        {job.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="social">
            <div className="space-y-4">
              <h3 className="font-semibold text-foreground">
                Platform Selection
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {socialPlatforms.map((platform) => (
                  <div
                    key={platform.id}
                    className="bg-card border border-border rounded-xl p-3 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <span>{platform.icon}</span>
                      <span className="text-sm font-medium">
                        {platform.name}
                      </span>
                    </div>
                    <Switch
                      checked={enabledPlatforms.includes(platform.id)}
                      onCheckedChange={() => togglePlatform(platform.id)}
                      data-ocid={`admin.social.${platform.id}_switch`}
                    />
                  </div>
                ))}
              </div>
              <div className="bg-card border border-border rounded-xl p-4">
                <h4 className="font-semibold text-foreground mb-3">
                  Today's Auto-Generated Post Preview
                </h4>
                <div className="space-y-2">
                  {(["en", "bn", "hi"] as const).map((lang) => (
                    <div key={lang} className="p-3 bg-muted rounded-lg">
                      <p className="text-xs font-medium text-muted-foreground mb-1">
                        {lang === "en"
                          ? "🇬🇧 English"
                          : lang === "bn"
                            ? "🇮🇳 Bengali"
                            : "🇮🇳 Hindi"}
                      </p>
                      <p className="text-xs text-foreground">
                        {lang === "en"
                          ? "🌟 Daily Practice – CARE Institution\nQ: Happy : Joyful :: Cold : ?\nA) Warm B) Hot C) Chilly D) Icy"
                          : lang === "bn"
                            ? "🌟 আজকের প্রশ্ন – CARE Institution\nপ্রশ্ন: Happy : Joyful :: Cold : ?"
                            : "🌟 आज का प्रश्न – CARE Institution\nप्रश्न: Happy : Joyful :: Cold : ?"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <Button
                  className="flex-1 bg-secondary text-white"
                  onClick={handleSchedulePost}
                  data-ocid="admin.social.schedule_button"
                >
                  🗓 Schedule Post
                </Button>
                <Button
                  className="flex-1 bg-primary text-white"
                  onClick={handlePostNow}
                  data-ocid="admin.social.post_button"
                >
                  🚀 Post Now
                </Button>
              </div>
              <h3 className="font-semibold text-foreground">Recent Posts</h3>
              {recentPosts.map((post) => (
                <div
                  key={`${post.platform}-${post.date}`}
                  className="bg-card border border-border rounded-xl p-3.5 shadow-xs flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {post.platform} — {post.content}
                    </p>
                    <p className="text-xs text-muted-foreground">{post.date}</p>
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                    {post.status}
                  </span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="space-y-5">
              <h3 className="font-semibold text-foreground">Top Performers</h3>
              <div className="bg-card border border-border rounded-xl overflow-hidden shadow-xs">
                <div className="grid grid-cols-4 gap-2 px-4 py-2 bg-muted text-xs font-semibold text-muted-foreground">
                  <span>Name</span>
                  <span>Mobile</span>
                  <span>Tests</span>
                  <span>Avg %</span>
                </div>
                {topStudents.map((s) => (
                  <div
                    key={s.name}
                    className="grid grid-cols-4 gap-2 px-4 py-3 border-t border-border text-sm"
                  >
                    <span className="font-medium truncate">{s.name}</span>
                    <span className="text-muted-foreground text-xs">
                      {s.mobile}
                    </span>
                    <span>{s.tests}</span>
                    <span
                      className={`font-semibold ${s.avgScore >= 80 ? "text-green-600" : "text-primary"}`}
                    >
                      {s.avgScore}%
                    </span>
                  </div>
                ))}
              </div>
              <h3 className="font-semibold text-foreground">
                Subject Attempt Stats
              </h3>
              <div className="space-y-2">
                {subjectAttempts.map((s) => (
                  <div
                    key={s.subject}
                    className="bg-card border border-border rounded-xl p-3.5 shadow-xs flex items-center justify-between"
                  >
                    <div>
                      <p className="text-sm font-medium">{s.subject}</p>
                      <p className="text-xs text-muted-foreground">
                        {s.attempts.toLocaleString()} attempts
                      </p>
                    </div>
                    <span className="text-sm font-bold text-green-600">
                      ₹{s.revenue.toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {revenueStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-card border border-border rounded-xl p-3 text-center shadow-xs"
                  >
                    <p className="text-xl">{stat.icon}</p>
                    <p className="text-lg font-bold text-foreground mt-1">
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
