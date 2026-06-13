'use client';

import { useState, useEffect } from 'react';
import { schemesService } from '@/services/schemes';
import { GovernmentScheme } from '@/types';
import SchemeCard from '@/components/SchemeCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import Sidebar from '@/components/Sidebar';
import VoiceButton from '@/components/VoiceButton';
import { useLanguage, translations } from '@/contexts/LanguageContext';

export default function SchemesPage() {
  const [schemes, setSchemes] = useState<GovernmentScheme[]>([]);
  const [loading, setLoading] = useState(true);
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    schemesService.getSchemes().then(data => {
      setSchemes(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-container-margin py-stack-lg bg-surface">
      <div className="flex flex-col items-center text-center mb-stack-md gap-4">
        <div className="w-16 h-16 rounded-2xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
          <span className="material-symbols-outlined text-[32px]">account_balance</span>
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg">{t.schemesTitle}</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mt-2">{t.schemesDesc}</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input 
          type="text" 
          placeholder={t.searchSchemes} 
          className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 focus:outline-none focus:border-primary"
        />
        <select className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 focus:outline-none focus:border-primary">
          <option>{t.allCategories}</option>
          <option>Agriculture</option>
          <option>Education</option>
          <option>Health</option>
        </select>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="flex flex-col gap-4">
          {schemes.map(scheme => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      )}
      <VoiceButton />
      <Sidebar />
    </div>
  );
}
