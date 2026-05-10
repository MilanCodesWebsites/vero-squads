import { HugeiconsIcon } from '@hugeicons/react';
import { AiLockIcon } from '@hugeicons/core-free-icons';

export function Footer() {
  return (
    <footer id="about" className="bg-[#000]">
      <div className="border-t border-[#222]">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            <div>
              <div className="text-lg font-semibold text-white">Vero.</div>
              <div className="mt-2 text-sm text-white/60">
                AI-powered product verification for Nigeria.
              </div>
            </div>

            <div className="md:justify-self-center">
              <nav className="flex flex-col gap-3 text-sm">
                <a href="#home" className="text-white/70 hover:text-white">
                  Home
                </a>
                <a href="#features" className="text-white/70 hover:text-white">
                  Features
                </a>
                <a href="#pricing" className="text-white/70 hover:text-white">
                  Pricing
                </a>
                <a href="#about" className="text-white/70 hover:text-white">
                  About
                </a>
              </nav>
            </div>

            <div className="md:justify-self-end">
              <div className="inline-flex items-center gap-2 text-sm text-white/70">
                <HugeiconsIcon icon={AiLockIcon} size={16} color="#AAFF00" strokeWidth={1.8} />
                <span>Secured by Squad</span>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center text-xs text-white/40">
            © 2026 Vero. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
