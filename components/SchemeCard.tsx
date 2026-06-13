import { GovernmentScheme } from '@/types';

export default function SchemeCard({ scheme }: { scheme: GovernmentScheme }) {
  return (
    <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-2xl flex flex-col gap-4 hover:border-primary transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed-variant">
          <span className="material-symbols-outlined">account_balance</span>
        </div>
        <h3 className="font-headline-md text-headline-md text-on-surface flex-1">{scheme.title}</h3>
      </div>
      <p className="font-body-md text-body-md text-on-surface-variant">{scheme.description}</p>
      
      <div className="mt-2">
        <h5 className="font-label-lg text-label-lg mb-1">Eligibility:</h5>
        <ul className="list-disc list-inside text-body-md text-on-surface-variant">
          {scheme.eligibility.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-4 flex justify-end">
        <a href={scheme.link} className="text-primary font-label-lg text-label-lg flex items-center gap-1 hover:underline">
          Learn More <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </a>
      </div>
    </div>
  );
}
