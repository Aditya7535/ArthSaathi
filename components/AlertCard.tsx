import { ScamAnalysis } from '@/types';

export default function AlertCard({ analysis }: { analysis: ScamAnalysis }) {
  const isDanger = analysis.isScam;

  return (
    <div className={`p-6 rounded-2xl flex flex-col gap-4 border ${isDanger ? 'bg-error-container border-error text-on-error-container' : 'bg-primary-container border-primary text-on-primary-container'}`}>
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          {isDanger ? 'warning' : 'check_circle'}
        </span>
        <h3 className="font-headline-lg text-headline-lg">{isDanger ? 'Scam Alert!' : 'Safe Message'}</h3>
      </div>
      <p className="font-body-md text-body-md">{analysis.reason}</p>
      
      {analysis.safetyTips && analysis.safetyTips.length > 0 && (
        <div className="mt-2 bg-surface-container-lowest/50 p-4 rounded-xl text-on-surface">
          <h5 className="font-label-lg text-label-lg mb-2">Safety Tips:</h5>
          <ul className="list-disc list-inside text-body-md">
            {analysis.safetyTips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
