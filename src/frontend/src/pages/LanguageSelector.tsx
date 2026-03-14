import { Button } from "@/components/ui/button";
import { type Language, useApp } from "../context/AppContext";

const languages: {
  code: Language;
  label: string;
  native: string;
  desc: string;
}[] = [
  { code: "en", label: "English", native: "English", desc: "Learn in English" },
  { code: "bn", label: "Bengali", native: "বাংলা", desc: "বাংলায় শিখুন" },
  { code: "hi", label: "Hindi", native: "हिन्দী", desc: "हिंदी में पढ़ें" },
];

export default function LanguageSelector() {
  const { setLanguage, setCurrentScreen } = useApp();

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setCurrentScreen("login");
  };

  return (
    <div className="mobile-container flex flex-col bg-background">
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm">
          <div className="text-center mb-8">
            <div className="text-4xl mb-3">🇮🇳</div>
            <h2 className="font-display text-2xl font-bold text-foreground">
              Choose Your Language
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              আপনার ভাষা বেছুন | अपनी भाषा चुनें
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {languages.map((lang) => (
              <button
                type="button"
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-border hover:border-primary hover:bg-primary/5 transition-all active:scale-[0.98] text-left"
                data-ocid={`lang.${lang.code}_button`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-xl font-bold text-primary">
                  {lang.native.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-foreground text-lg">
                    {lang.native}
                  </p>
                  <p className="text-muted-foreground text-sm">{lang.desc}</p>
                </div>
                <div className="ml-auto text-muted-foreground">›</div>
              </button>
            ))}
          </div>
          <Button
            variant="ghost"
            className="w-full mt-6 text-muted-foreground"
            onClick={() => handleSelect("en")}
          >
            Skip, use English
          </Button>
        </div>
      </div>
    </div>
  );
}
