'use client';

import { useState } from 'react';
import { scamService } from '@/services/scam';
import { ScamAnalysis } from '@/types';
import AlertCard from '@/components/AlertCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import Sidebar from '@/components/Sidebar';
import VoiceButton from '@/components/VoiceButton';

export default function ScamDetectorPage() {
  const [input, setInput] = useState('');
  const [analysis, setAnalysis] = useState<ScamAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setAnalysis(null);
    const result = await scamService.analyzeMessage(input);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-container-margin py-stack-lg">
      <div className="flex flex-col items-center text-center mb-stack-md gap-4">
        <div className="w-16 h-16 rounded-2xl bg-error-container flex items-center justify-center text-on-error-container">
          <span className="material-symbols-outlined text-[32px]">security</span>
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg">Scam Detector</h1>
          <p className="font-body-lg text-on-surface-variant max-w-2xl mt-2">Paste a suspicious SMS, WhatsApp message, or offer here to check if it's safe.</p>
        </div>
      </div>

      <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 mb-6">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste message here (e.g., 'You won a lottery, click here to claim...')"
          className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-4 min-h-[150px] focus:outline-none focus:border-error resize-y"
        ></textarea>
        <div className="flex justify-end mt-4">
          <button 
            onClick={handleAnalyze}
            disabled={loading || !input.trim()}
            className="bg-primary text-on-primary px-6 py-3 rounded-full font-label-lg text-label-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <span className="material-symbols-outlined">search</span>
            Analyze Message
          </button>
        </div>
      </div>

      {loading && <LoadingSpinner />}
      
      {analysis && !loading && (
        <AlertCard analysis={analysis} />
      )}

      <VoiceButton />
      <Sidebar />
    </div>
  );
}
