import { HugeiconsIcon } from '@hugeicons/react';
import { CheckmarkCircle01Icon } from '@hugeicons/core-free-icons';

const LIME = '#AAFF00';

type PricingCardProps = {
  eyebrow: string;
  price: string;
  unit: string;
  description: string;
  features: string[];
  buttonText: string;
  buttonVariant: 'lime' | 'white';
  highlighted?: boolean;
  badgeText?: string;
};

function PricingCard({
  eyebrow,
  price,
  unit,
  description,
  features,
  buttonText,
  buttonVariant,
  highlighted,
  badgeText,
}: PricingCardProps) {
  return (
    <div
      className={
        'relative flex h-full flex-col rounded-2xl border bg-[#0f0f0f] p-7 sm:p-8 ' +
        (highlighted ? 'border-[#AAFF00]' : 'border-white/10')
      }
    >
      {badgeText ? (
        <div className="absolute -top-3 left-6 inline-flex items-center rounded-full bg-[#AAFF00] px-3 py-1 text-xs font-semibold tracking-tight text-black">
          {badgeText}
        </div>
      ) : null}

      <div className="text-lg font-semibold text-white">{eyebrow}</div>

      <div className="mt-4 flex items-end gap-2">
        <div className="text-4xl font-bold tracking-tight text-white sm:text-5xl">{price}</div>
        <div className="pb-1 text-sm font-medium text-white/50">{unit}</div>
      </div>

      <div className="mt-3 text-sm leading-relaxed text-white/60">{description}</div>

      <div className="mt-6 space-y-3">
        {features.map((line) => (
          <div key={line} className="flex items-start gap-3">
            <div className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-white/5">
              <HugeiconsIcon icon={CheckmarkCircle01Icon} color={LIME} size={16} strokeWidth={1.8} />
            </div>
            <div className="text-sm text-white/70">{line}</div>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <a
          href="/verify"
          className={
            'block w-full rounded-full px-4 py-3 text-sm font-semibold text-center transition-colors ' +
            (buttonVariant === 'lime'
              ? 'bg-[#AAFF00] text-black hover:bg-[#AAFF00]/90'
              : 'bg-white text-black hover:bg-white/90')
          }
        >
          {buttonText}
        </a>
      </div>
    </div>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="bg-[#000]">
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-18 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold tracking-[0.24em] text-[#AAFF00]">PRICING</div>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Simple, honest pricing.
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-white/60 sm:text-base">
            Pay only for what you verify. No subscriptions, no surprises.
          </p>
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <div className="grid w-full max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
            <PricingCard
              eyebrow="Pay Per Scan"
              price="₦500"
              unit="/verification"
              description="For individuals and one-off checks."
              features={[
                'Full NAFDAC verification report',
                'AI-powered number extraction',
                'Instant result',
              ]}
              buttonText="Verify Now"
              buttonVariant="lime"
            />

            <PricingCard
              eyebrow="Bulk Plan"
              price="₦3,500"
              unit="/10 verifications"
              description="For businesses and procurement teams."
              features={[
                'Full NAFDAC verification report',
                'AI-powered number extraction',
                'Instant result',
                'Priority processing',
                'Report history & exports',
              ]}
              buttonText="Get Bulk Access"
              buttonVariant="white"
              highlighted
              badgeText="Most Popular"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
