import Sidebar from '@/components/Sidebar';
import VoiceButton from '@/components/VoiceButton';

export default function ProfilePage() {
  return (
    <div className="max-w-3xl mx-auto px-container-margin py-stack-lg">
      <div className="bg-surface-container-lowest border border-outline-variant rounded-3xl p-8 flex flex-col items-center text-center gap-4">
        <div className="w-24 h-24 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-[40px] font-bold">
          A
        </div>
        <div>
          <h1 className="font-display-lg text-display-lg">ArthSaathi User</h1>
          <p className="font-body-lg text-on-surface-variant">+91 98765 43210</p>
        </div>
        
        <div className="w-full border-t border-outline-variant mt-6 pt-6 flex flex-col gap-4">
          <button className="w-full flex items-center justify-between p-4 bg-surface rounded-2xl border border-outline-variant hover:bg-surface-container-high transition-colors">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">language</span>
              <span className="font-headline-md text-headline-md">Language Preferences</span>
            </div>
            <span className="material-symbols-outlined">chevron_right</span>
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-surface rounded-2xl border border-outline-variant hover:bg-surface-container-high transition-colors">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary">settings</span>
              <span className="font-headline-md text-headline-md">Account Settings</span>
            </div>
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
      <VoiceButton />
      <Sidebar />
    </div>
  );
}
