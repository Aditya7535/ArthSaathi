'use client';

import Sidebar from '@/components/Sidebar';
import VoiceButton from '@/components/VoiceButton';
import { useLanguage, translations } from '@/contexts/LanguageContext';

export default function LearningHubPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="max-w-6xl mx-auto px-container-margin py-stack-lg">
      <div className="text-center mb-stack-md">
        <h1 className="font-display-lg text-display-lg">{t.learningTitle}</h1>
        <p className="font-body-lg text-on-surface-variant">{t.learningDesc}</p>
      </div>

      <div className="bento-grid">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="col-span-4 md:col-span-6 lg:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
            <div className="bg-surface-container-high h-40 flex items-center justify-center relative">
              <span className="material-symbols-outlined text-[48px] text-primary opacity-80" style={{ fontVariationSettings: "'FILL' 1" }}>play_circle</span>
            </div>
            <div className="p-4">
              <span className="font-label-md text-label-md text-secondary">Basics of Saving</span>
              <h3 className="font-headline-md text-headline-md mt-1 mb-2">How to start saving from zero</h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">Learn the fundamental rules of setting money aside even when income is tight.</p>
            </div>
          </div>
        ))}
      </div>
      <VoiceButton />
      <Sidebar />
    </div>
  );
}
