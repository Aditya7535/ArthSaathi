'use client';

import Link from 'next/link';
import VoiceButton from '@/components/VoiceButton';
import Sidebar from '@/components/Sidebar';
import LanguageSelector from '@/components/LanguageSelector';
import { useLanguage, translations } from '@/contexts/LanguageContext';

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <>
      {/* Hero Section */}
      <section className="hero-pattern pt-stack-lg pb-24 px-container-margin overflow-hidden flex flex-col items-center text-center">
        <div className="bg-illustration"></div>
        <div className="relative z-10 max-w-2xl mx-auto flex flex-col gap-stack-sm">
          <div className="inline-flex items-center gap-2 self-center px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-md text-label-md mb-2">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span>Trusted by 10 Lakh+ Households</span>
          </div>
          <h1 className="font-display-lg text-display-lg text-on-surface leading-tight">
            {t.heroTitle}
          </h1>
          <p className="font-body-lg-mobile text-body-lg-mobile md:font-body-lg md:text-body-lg text-on-surface-variant px-4">
            {t.heroDesc}
          </p>
          <div className="flex flex-col gap-4 mt-stack-md w-full sm:flex-row sm:justify-center">
            <Link href="/talk-to-ai" className="bg-primary text-on-primary h-touch-target-min px-8 rounded-xl font-headline-md text-headline-md shadow-sm active:scale-95 transition-transform flex items-center justify-center gap-2 group">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
              {t.talkToAi}
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </Link>
            <Link href="/learning-hub" className="border-2 border-secondary text-secondary h-touch-target-min px-8 rounded-xl font-headline-md text-headline-md active:scale-95 transition-transform flex items-center justify-center gap-2">
              {t.learnAboutMoney}
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content (Bento Grid Style) */}
      <section className="px-container-margin -mt-16 relative z-20 pb-stack-lg">
        <div className="bento-grid max-w-6xl mx-auto">
          {/* Language Selector Card */}
          <LanguageSelector />

          {/* Security Badge Card */}
          <div className="col-span-4 md:col-span-4 bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl flex flex-col items-center text-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            </div>
            <h3 className="font-headline-md text-headline-md">{t.safeTitle}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">{t.safeDesc}</p>
            <div className="mt-2 flex gap-4 grayscale opacity-70">
              <span className="material-symbols-outlined">verified_user</span>
              <span className="material-symbols-outlined">lock</span>
            </div>
          </div>

          {/* Feature 1: AI Chat */}
          <Link href="/talk-to-ai" className="col-span-4 md:col-span-4 bg-surface-container-low p-6 rounded-2xl flex flex-col gap-4 border border-outline-variant/30 hover:border-primary transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant">
              <span className="material-symbols-outlined">forum</span>
            </div>
            <h4 className="font-headline-md text-headline-md">{t.bolKarTitle}</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">{t.bolKarDesc}</p>
          </Link>

          {/* Feature 2: Schemes */}
          <Link href="/schemes" className="col-span-4 md:col-span-4 bg-surface-container-low p-6 rounded-2xl flex flex-col gap-4 border border-outline-variant/30 hover:border-primary transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant">
              <span className="material-symbols-outlined">account_balance</span>
            </div>
            <h4 className="font-headline-md text-headline-md">{t.yojnaTitle}</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">{t.yojnaDesc}</p>
          </Link>

          {/* Feature 3: Goal Tracking */}
          <Link href="/budget-planner" className="col-span-4 md:col-span-4 bg-surface-container-low p-6 rounded-2xl flex flex-col gap-4 border border-outline-variant/30 hover:border-primary transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant">
              <span className="material-symbols-outlined">flag</span>
            </div>
            <h4 className="font-headline-md text-headline-md">{t.sapneTitle}</h4>
            <p className="font-body-md text-body-md text-on-surface-variant">{t.sapneDesc}</p>
          </Link>
        </div>
      </section>

      {/* Success Progress Section */}
      <section className="bg-surface-container-lowest py-stack-lg border-y border-outline-variant mb-16 md:mb-0">
        <div className="px-container-margin max-w-3xl mx-auto flex flex-col gap-stack-md">
          <div className="text-center">
            <h2 className="font-headline-lg text-headline-lg">{t.communityTitle}</h2>
            <p className="text-on-surface-variant">{t.communityDesc}</p>
          </div>
          <div className="bg-surface p-6 rounded-2xl border border-outline-variant">
            <div className="flex justify-between mb-2">
              <span className="font-label-lg text-label-lg">Total Savings Goal Met</span>
              <span className="font-label-lg text-label-lg text-primary">₹8.5 Cr</span>
            </div>
            <div className="w-full bg-surface-container-high h-4 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full transition-all duration-1000" style={{ width: '75%' }}></div>
            </div>
            <div className="flex justify-between mt-2 text-on-surface-variant font-label-md text-label-md">
              <span>Started in 2023</span>
              <span>Goal: ₹10 Cr</span>
            </div>
          </div>
        </div>
      </section>

      <VoiceButton />
      <Sidebar />
    </>
  );
}
