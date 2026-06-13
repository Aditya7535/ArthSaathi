import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full px-container-margin py-stack-lg flex flex-col items-center gap-stack-md bg-surface-container-lowest dark:bg-surface-container-low border-t border-outline-variant text-secondary dark:text-secondary-fixed">
      <div className="flex flex-col items-center gap-2">
        <span className="font-headline-md text-primary">ArthSaathi AI</span>
        <p className="font-body-md text-body-md-mobile text-on-surface-variant text-center px-4">
          © 2024 ArthSaathi AI. Dependable & Transparent Financial Guidance.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-gutter">
        <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
          About Us
        </Link>
        <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
          Privacy Policy
        </Link>
        <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
          Security Badges
        </Link>
        <Link href="#" className="text-on-surface-variant hover:text-primary transition-colors">
          Help Center
        </Link>
      </div>
      <div className="flex gap-4 mt-2">
        <div className="p-2 bg-surface-container-high rounded-full cursor-pointer">
          <img alt="Facebook" className="opacity-50 grayscale w-6 h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJn1TebxRHGbuG8MlteAtql0F3lmhA-wRir1DBV03AByZd5aCE3wZ9jMeuh_ft6LsqyGJqiGii7HVNrEEhFQk56_PO1OLUnSF2LpZbYnuqmNCcWLob-yS1_OUv-lI_SqZmmB_Zpmg3fLdyP-vRO-zqbPH_y2RECg5WRSjK570GF1XQz5za-Ks_9sZ1Vz18UvPTdAxrD-ikOPSFEEyKBJdcExl81tbiCz8InVBOkzuX2VvAchKXNfdnrnV0AxXt1G3anYMk79KfeWY"/>
        </div>
        <div className="p-2 bg-surface-container-high rounded-full cursor-pointer">
          <img alt="WhatsApp" className="opacity-50 grayscale w-6 h-6" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDe5Fiikf1q1ZOve-2h45_t4YKVPonUFDPRRvNv_VZjK-5Gp2SJI2Z6NzvCe3n-Km1BCQjOO4_VtF8Em9ydnONa1rFqHa6y22ILmm_H9ZjvtKCzpz1l_tB_JDcNY3H9oe2Y2coXXvG-U0oyISKAUMewoylaEXiV4GgpqXha-nZd6Rs0slmJo3Uee_iPfQmObIBdd4XS4pAPbgU_ME7ihgLQMeedGe1M2o9vIoNN0mod01d2gqTddQl-7p_YRPQtoiM1muqcT4QxDyg"/>
        </div>
      </div>
    </footer>
  );
}
