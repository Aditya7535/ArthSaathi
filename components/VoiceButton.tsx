'use client';
export default function VoiceButton({ onClick }: { onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="fixed bottom-24 right-container-margin z-[55] w-14 h-14 bg-primary text-on-primary rounded-full shadow-[0px_4px_12px_rgba(0,0,0,0.08)] flex items-center justify-center active:scale-90 transition-transform md:hidden hover:bg-surface-tint"
    >
      <span className="material-symbols-outlined text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
    </button>
  );
}
