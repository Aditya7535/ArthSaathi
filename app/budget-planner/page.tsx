'use client';

import { useState, useEffect } from 'react';
import { budgetService } from '@/services/budget';
import { FinancialGoal } from '@/types';
import FinancialCard from '@/components/FinancialCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import Sidebar from '@/components/Sidebar';
import VoiceButton from '@/components/VoiceButton';
import { useLanguage, translations } from '@/contexts/LanguageContext';

export default function BudgetPlannerPage() {
  const [goals, setGoals] = useState<FinancialGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    budgetService.getGoals().then(data => {
      setGoals(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-container-margin py-stack-lg">
      <div className="text-center mb-stack-md">
        <h1 className="font-display-lg text-display-lg">{t.budgetTitle}</h1>
        <p className="font-body-lg text-on-surface-variant">{t.budgetDesc}</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <div className="bento-grid">
          {goals.map(goal => (
            <div key={goal.id} className="col-span-4 md:col-span-6 lg:col-span-4">
              <FinancialCard goal={goal} />
            </div>
          ))}
          <div className="col-span-4 md:col-span-6 lg:col-span-4 bg-surface-container-lowest border-2 border-dashed border-outline-variant rounded-2xl flex flex-col items-center justify-center p-6 text-on-surface-variant hover:border-primary hover:text-primary transition-colors cursor-pointer min-h-[160px]">
            <span className="material-symbols-outlined text-[32px] mb-2">add_circle</span>
            <span className="font-headline-md text-headline-md">{t.addNewGoal}</span>
          </div>
        </div>
      )}
      <VoiceButton />
      <Sidebar />
    </div>
  );
}
