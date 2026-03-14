import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { useApp } from "../context/AppContext";

export default function RegisterScreen() {
  const { setCurrentScreen, setUser, language } = useApp();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (mobile.length < 10) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({
        name: name.trim(),
        mobile,
        language,
        isGuest: false,
        isAdmin: false,
        joinedDate: new Date().toLocaleDateString("en-IN"),
      });
      setCurrentScreen("home");
      toast.success("Registration successful! Welcome to CARE Institution 🎉");
    }, 1200);
  };

  return (
    <div className="mobile-container flex flex-col bg-background">
      <div className="flex-1 flex flex-col justify-center p-6">
        <button
          type="button"
          onClick={() => setCurrentScreen("login")}
          className="flex items-center gap-1 text-muted-foreground text-sm mb-6 self-start"
        >
          ← Back to Login
        </button>

        {/* Logo */}
        <div className="mb-8 text-center">
          <div className="bg-white border border-border rounded-xl px-4 py-2.5 inline-block shadow-xs mb-4">
            <img
              src="/assets/generated/care-institution-logo.dim_800x300.png"
              alt="CARE Institution"
              className="h-10 w-auto object-contain"
            />
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground">
            Create Account
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Start your exam preparation journey
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <Label>Full Name</Label>
            <Input
              placeholder="Rahul Kumar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 text-base"
              data-ocid="auth.name_input"
            />
          </div>
          <div>
            <Label>Mobile Number</Label>
            <div className="flex gap-2 mt-1.5">
              <span className="flex items-center px-3 bg-muted rounded-lg text-sm font-medium border border-border">
                +91
              </span>
              <Input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="9876543210"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
                className="text-base"
                data-ocid="auth.mobile_input"
              />
            </div>
          </div>
          <div className="rounded-lg bg-primary/5 border border-primary/20 p-3">
            <p className="text-sm text-foreground">
              🌍 Language:{" "}
              <strong>
                {language === "en"
                  ? "English"
                  : language === "bn"
                    ? "বাংলা"
                    : "हिन्দী"}
              </strong>
              <button
                type="button"
                onClick={() => setCurrentScreen("language")}
                className="ml-2 text-primary text-xs underline"
              >
                Change
              </button>
            </p>
          </div>
          <Button
            className="w-full h-12 text-base font-semibold bg-primary text-white hover:bg-primary/90"
            onClick={handleRegister}
            disabled={loading}
            data-ocid="auth.register_button"
          >
            {loading ? "Creating Account..." : "Create Free Account"}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            By registering, you agree to our Terms of Service. No spam, ever.
          </p>
        </div>
      </div>
    </div>
  );
}
