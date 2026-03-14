import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { useApp } from "../context/AppContext";

export default function LoginScreen() {
  const { setCurrentScreen, setUser, language } = useApp();
  const [step, setStep] = useState<"mobile" | "otp">("mobile");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const labels = {
    en: {
      title: "Welcome Back!",
      subtitle: "Login to continue learning",
      mobilePlaceholder: "Enter mobile number",
      getOtp: "Get OTP",
      verifyOtp: "Verify & Login",
      otpSent: "OTP sent to",
      guest: "Continue as Guest",
      register: "New student? Register here",
      admin: "Admin Login",
      otpHint: "(Use any 4-digit code)",
    },
    bn: {
      title: "স্বাগতম!",
      subtitle: "শেখা জারি রাখতে লগইন করুন",
      mobilePlaceholder: "মোবাইল নম্বর দিন",
      getOtp: "OTP পাঠান",
      verifyOtp: "যাচাই করুন",
      otpSent: "এ OTP পাঠানো হয়েছে",
      guest: "অতিথি হিসেবে প্রবেশ করুন",
      register: "নতুন শিক্ষার্থী? নিবন্ধন করুন",
      admin: "অ্যাডমিন লগইন",
      otpHint: "(যেকোনো 4 ডিজিট ব্যবহার করুন)",
    },
    hi: {
      title: "स्वागत है!",
      subtitle: "सीखना जारी रखने के लिए लॉगइन करें",
      mobilePlaceholder: "मोबाइल नंबर दर्ज करें",
      getOtp: "OTP भेजें",
      verifyOtp: "सत्यापित करें",
      otpSent: "इस पर OTP भेजा",
      guest: "अतिथि के रूप में जारी रखें",
      register: "नए छाত्र? यहां पंजीकरण करें",
      admin: "अडमिन लॉगइन",
      otpHint: "(कोई भी 4 अंक का उपयोग करें)",
    },
  };
  const l = labels[language];

  const handleGetOtp = () => {
    if (mobile.length < 10) {
      toast.error("Enter a valid 10-digit mobile number");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
      toast.success(`OTP sent to +91 ${mobile}`);
    }, 1000);
  };

  const handleVerifyOtp = () => {
    if (otp.length < 4) {
      toast.error("Enter the 4-digit OTP");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({
        name: "Rahul Kumar",
        mobile,
        language,
        isGuest: false,
        isAdmin: false,
        joinedDate: new Date().toLocaleDateString("en-IN"),
      });
      setCurrentScreen("home");
      toast.success("Login successful!");
    }, 1000);
  };

  const handleGuest = () => {
    setUser({
      name: "Guest",
      mobile: "",
      language,
      isGuest: true,
      isAdmin: false,
      joinedDate: new Date().toLocaleDateString("en-IN"),
    });
    setCurrentScreen("home");
  };

  const handleAdmin = () => {
    setUser({
      name: "Admin",
      mobile: "9999999999",
      language,
      isGuest: false,
      isAdmin: true,
      joinedDate: new Date().toLocaleDateString("en-IN"),
    });
    setCurrentScreen("home");
    window.location.hash = "#admin";
  };

  return (
    <div className="mobile-container flex flex-col bg-background">
      <div className="flex-1 flex flex-col justify-center p-6">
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
            {l.title}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">{l.subtitle}</p>
        </div>

        <div className="space-y-4">
          {step === "mobile" ? (
            <>
              <div>
                <Label className="text-sm font-medium">
                  {l.mobilePlaceholder}
                </Label>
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
                    onChange={(e) =>
                      setMobile(e.target.value.replace(/\D/g, ""))
                    }
                    className="text-base"
                    data-ocid="auth.mobile_input"
                  />
                </div>
              </div>
              <Button
                className="w-full h-12 text-base font-semibold bg-primary text-white hover:bg-primary/90"
                onClick={handleGetOtp}
                disabled={loading}
                data-ocid="auth.login_button"
              >
                {loading ? "Sending..." : l.getOtp}
              </Button>
            </>
          ) : (
            <>
              <div className="text-center text-sm text-muted-foreground">
                {l.otpSent} +91 {mobile}{" "}
                <span className="text-xs text-primary">{l.otpHint}</span>
              </div>
              <div>
                <Label className="text-sm font-medium">Enter OTP</Label>
                <Input
                  type="tel"
                  inputMode="numeric"
                  maxLength={4}
                  placeholder="1234"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  className="text-center text-2xl tracking-[0.5em] font-mono mt-1.5"
                  data-ocid="auth.otp_input"
                />
              </div>
              <Button
                className="w-full h-12 text-base font-semibold bg-primary text-white hover:bg-primary/90"
                onClick={handleVerifyOtp}
                disabled={loading}
                data-ocid="auth.login_button"
              >
                {loading ? "Verifying..." : l.verifyOtp}
              </Button>
              <Button
                variant="ghost"
                className="w-full"
                onClick={() => setStep("mobile")}
              >
                Change Number
              </Button>
            </>
          )}
        </div>

        <div className="mt-6 space-y-3">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-3 text-muted-foreground">
                or
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full h-11"
            onClick={handleGuest}
          >
            {l.guest}
          </Button>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              className="flex-1 text-sm text-muted-foreground"
              onClick={() => setCurrentScreen("register")}
              data-ocid="auth.register_button"
            >
              {l.register}
            </Button>
            <Button
              variant="ghost"
              className="flex-1 text-sm text-secondary"
              onClick={handleAdmin}
            >
              {l.admin}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
