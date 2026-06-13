'use client';

import { useLanguage, translations } from '@/contexts/LanguageContext';

const languages = ['English', 'हिंदी', 'বাংলা', 'తెలుగు', 'मराठी', 'தமிழ்'] as const;

export default function LanguageSelector() {
  const { language: selectedLang, setLanguage: setSelectedLang } = useLanguage();
  const t = translations[selectedLang];

  return (
    <div className="col-span-4 md:col-span-8 bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-headline-md text-headline-md text-on-surface">{t.bhasha}</h2>
        <span className="material-symbols-outlined text-secondary">translate</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => setSelectedLang(lang)}
            className={`px-4 py-2 rounded-full font-label-lg text-label-lg transition-colors ${
              selectedLang === lang
                ? 'border-2 border-primary bg-primary-container text-on-primary-container'
                : 'border border-outline text-on-surface hover:bg-surface-container-high'
            }`}
          >
            {lang}
          </button>
        ))}
      </div>
    </div>
  );
}
