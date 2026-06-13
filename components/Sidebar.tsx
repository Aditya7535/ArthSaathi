import Link from 'next/link';

export default function Sidebar() {
  return (
    <>
      {/* Bottom Nav for Mobile */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-2 py-2 md:hidden bg-surface dark:bg-surface-dim border-t border-outline-variant dark:border-outline shadow-sm">
        <Link href="/" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary active:scale-90 transition-transform">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home</span>
          <span className="font-label-md text-label-md">Home</span>
        </Link>
        <Link href="/schemes" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary active:scale-90 transition-transform">
          <span className="material-symbols-outlined">account_balance</span>
          <span className="font-label-md text-label-md">Schemes</span>
        </Link>
        <Link href="/budget-planner" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary active:scale-90 transition-transform">
          <span className="material-symbols-outlined">flag</span>
          <span className="font-label-md text-label-md">Goals</span>
        </Link>
        <Link href="/talk-to-ai" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary active:scale-90 transition-transform">
          <span className="material-symbols-outlined">smart_toy</span>
          <span className="font-label-md text-label-md">AI</span>
        </Link>
      </nav>
      {/* Desktop Sidebar could be added here if needed, hidden on mobile */}
    </>
  );
}
