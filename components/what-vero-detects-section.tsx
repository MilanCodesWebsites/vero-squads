import { HugeiconsIcon } from '@hugeicons/react';
import {
  AlertCircleIcon,
  DatabaseIcon,
  FactoryIcon,
  FileSearchIcon,
  FileVerifiedIcon,
  ScanImageIcon,
  Shield01Icon,
} from '@hugeicons/core-free-icons';
import BorderGlow from '@/components/border-glow';

const LIME = '#AAFF00';

type DetectItem = {
  icon: unknown;
  title: string;
  description: string;
};

const ITEMS: DetectItem[] = [
  {
    icon: ScanImageIcon,
    title: 'NAFDAC Number Extraction',
    description: 'AI reads registration numbers off packaging regardless of angle or lighting.',
  },
  {
    icon: DatabaseIcon,
    title: 'Registry Cross-Check',
    description: 'Verified directly against the official NAFDAC product database.',
  },
  {
    icon: FileVerifiedIcon,
    title: 'Product Status Verification',
    description: 'Confirms whether a product is currently active, suspended, or recalled.',
  },
  {
    icon: FactoryIcon,
    title: 'Manufacturer Validation',
    description: 'Checks that the manufacturer matches the registered product profile.',
  },
  {
    icon: AlertCircleIcon,
    title: 'Expiry & Recall Alerts',
    description: 'Flags products with expired registrations or active recall notices.',
  },
  {
    icon: Shield01Icon,
    title: 'Registration Authenticity',
    description: 'Detects mismatched or fabricated NAFDAC numbers before they cause harm.',
  },
];

export function WhatVeroDetectsSection() {
  return (
    <section id="features" className="bg-[#000]">
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-18 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold tracking-[0.24em] text-[#AAFF00]">
            WHAT WE DETECT
          </div>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Nothing gets past us.
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-white/60 sm:text-base">
            Every scan is cross-referenced directly against the NAFDAC product registry in real time.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-fr grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => (
            <BorderGlow
              key={item.title}
              className="h-full"
              edgeSensitivity={36}
              glowColor="170 255 0"
              backgroundColor="#0f0f0f"
              borderRadius={24}
              glowRadius={24}
              glowIntensity={1.15}
              coneSpread={22}
              animated={false}
              colors={['#AAFF00', '#AAFF00', '#AAFF00']}
              fillOpacity={0.08}
              idleBorderOpacity={0.32}
              idleGlowOpacity={0.18}
              hoverBorderBoost={0.2}
              hoverGlowBoost={0.26}
            >
              <div className="flex h-full flex-col p-8">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-black/20">
                  <HugeiconsIcon icon={item.icon as never} color={LIME} size={24} strokeWidth={1.6} />
                </div>

                <div className="mt-6 text-xl font-semibold leading-snug text-white">
                  {item.title}
                </div>
                <div className="mt-3 text-sm leading-relaxed text-white/60">
                  {item.description}
                </div>
              </div>
            </BorderGlow>
          ))}
        </div>
      </div>
    </section>
  );
}
