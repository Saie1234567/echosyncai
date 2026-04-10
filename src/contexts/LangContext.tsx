import React, { createContext, useContext, useState, ReactNode } from "react";

type Lang = "en" | "kn";

const translations: Record<string, Record<Lang, string>> = {
  "Dashboard": { en: "Dashboard", kn: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್" },
  "Attendance": { en: "Attendance", kn: "ಹಾಜರಾತಿ" },
  "Marks": { en: "Marks", kn: "ಅಂಕಗಳು" },
  "Fee Status": { en: "Fee Status", kn: "ಶುಲ್ಕ ಸ್ಥಿತಿ" },
  "Journals": { en: "Journals", kn: "ಜರ್ನಲ್‌ಗಳು" },
  "Login": { en: "Login", kn: "ಲಾಗಿನ್" },
  "Logout": { en: "Logout", kn: "ಲಾಗೌಟ್" },
  "Student": { en: "Student", kn: "ವಿದ್ಯಾರ್ಥಿ" },
  "Teacher": { en: "Teacher", kn: "ಶಿಕ್ಷಕ" },
  "Management": { en: "Management", kn: "ನಿರ್ವಹಣೆ" },
  "Upload": { en: "Upload", kn: "ಅಪ್‌ಲೋಡ್" },
  "Scan Bill": { en: "Scan Bill", kn: "ಬಿಲ್ ಸ್ಕ್ಯಾನ್" },
  "Digital Ledger": { en: "Digital Ledger", kn: "ಡಿಜಿಟಲ್ ಲೆಡ್ಜರ್" },
  "Assignments": { en: "Assignments", kn: "ನಿಯೋಜನೆಗಳು" },
  "Welcome": { en: "Welcome", kn: "ಸ್ವಾಗತ" },
  "Go Paperless": { en: "Go Paperless", kn: "ಕಾಗದರಹಿತ" },
  "FINFLOW Hub": { en: "FINFLOW Hub", kn: "ಫಿನ್‌ಫ್ಲೋ ಹಬ್" },
};

interface LangContextType {
  lang: Lang;
  toggleLang: () => void;
  t: (key: string) => string;
}

const LangContext = createContext<LangContextType | null>(null);

export const LangProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>("en");
  const toggleLang = () => setLang(l => l === "en" ? "kn" : "en");
  const t = (key: string) => translations[key]?.[lang] ?? key;

  return <LangContext.Provider value={{ lang, toggleLang, t }}>{children}</LangContext.Provider>;
};

export const useLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
};
