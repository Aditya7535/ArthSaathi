'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="bg-surface dark:bg-surface-dim text-primary dark:text-inverse-primary border-b border-outline-variant dark:border-outline flex justify-between items-center w-full px-container-margin py-stack-sm sticky top-0 z-[60]">
      <div className="flex items-center gap-2">
        {pathname !== '/' && (
          <button 
            onClick={() => router.back()} 
            className="material-symbols-outlined p-2 hover:bg-surface-container-high transition-colors rounded-full mr-1 text-on-surface"
            title="Go Back"
          >
            arrow_back
          </button>
        )}
        <Link href="/">
          <span className="font-headline-lg-mobile text-headline-lg-mobile text-primary dark:text-primary-fixed cursor-pointer">
            ArthSaathi AI
          </span>
        </Link>
      </div>
      <div className="flex items-center gap-stack-sm">
        <button className="material-symbols-outlined p-2 hover:bg-surface-container-high transition-colors rounded-full" title="Select Language">
          language
        </button>
        <button className="material-symbols-outlined p-2 hover:bg-surface-container-high transition-colors rounded-full">
          contrast
        </button>
        <button className="material-symbols-outlined p-2 hover:bg-surface-container-high transition-colors rounded-full">
          format_size
        </button>
      </div>
    </nav>
  );
}
