import { FinancialGoal } from '@/types';

export default function FinancialCard({ goal }: { goal: FinancialGoal }) {
  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);

  return (
    <div className="bg-surface-container-low p-6 rounded-2xl flex flex-col gap-4 border border-outline-variant/30 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed-variant">
          <span className="material-symbols-outlined">{goal.icon}</span>
        </div>
        <span className="font-label-md text-label-md bg-secondary-container text-on-secondary-container px-2 py-1 rounded-full">
          Target: ₹{goal.targetAmount.toLocaleString('en-IN')}
        </span>
      </div>
      <h4 className="font-headline-md text-headline-md">{goal.title}</h4>
      <div className="flex flex-col gap-2 mt-2">
        <div className="flex justify-between font-label-md text-label-md">
          <span className="text-on-surface-variant">Saved: ₹{goal.currentAmount.toLocaleString('en-IN')}</span>
          <span className="text-primary font-bold">{progress.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
          <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
}
