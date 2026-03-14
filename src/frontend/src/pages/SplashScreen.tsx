import { useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function SplashScreen() {
  const { setCurrentScreen } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => setCurrentScreen("language"), 2500);
    return () => clearTimeout(timer);
  }, [setCurrentScreen]);

  return (
    <div className="mobile-container flex flex-col items-center justify-center bg-gradient-to-br from-primary/90 to-secondary/90 text-white">
      <div className="flex flex-col items-center gap-6 animate-fade-in w-full px-8">
        {/* Logo image — white background rect, shown on the gradient via rounded card */}
        <div className="relative">
          <div className="absolute -inset-2 rounded-full bg-white/20 animate-pulse-ring" />
          <div className="bg-white rounded-2xl shadow-modal px-5 py-3">
            <img
              src="/assets/generated/care-institution-logo.dim_800x300.png"
              alt="CARE Institution — Affordable Learning for Every Student"
              className="h-16 w-auto object-contain"
            />
          </div>
        </div>

        <div className="text-center">
          <p className="text-white/80 text-sm font-medium">
            Affordable Learning for Every Student
          </p>
          <p className="mt-1 text-white/60 text-xs">
            প্রতিটি শিক্ষার্থীর জন্য সাশ্রয়ী শিক্ষা | हर छाত्र के लिए सस्ती शिक्षा
          </p>
        </div>

        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-1.5 rounded-full bg-white/60 animate-pulse"
              style={{ width: i === 1 ? 28 : 8, animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 text-center">
        <p className="text-white/50 text-xs">SSC • Railway • Banking • WBCS</p>
        <p className="text-white/40 text-xs mt-1">careinstitution.com</p>
      </div>
    </div>
  );
}
