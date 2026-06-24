import { createContext, useState } from "react";

export const LanguageContext = createContext();

function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "en"
  );

  const toggleLanguage = () => {
    const newLang =
      language === "en" ? "te" : "en";

    setLanguage(newLang);

    localStorage.setItem(
      "language",
      newLang
    );
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export default LanguageProvider;