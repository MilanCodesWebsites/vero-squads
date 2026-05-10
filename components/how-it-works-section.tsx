import { HugeiconsIcon } from '@hugeicons/react'
import {
  AiLockIcon,
  CheckmarkBadge02Icon,
  CheckmarkCircle01Icon,
  CreditCardIcon,
  File02Icon,
  Upload01Icon,
} from '@hugeicons/core-free-icons'

export function HowItWorksSection() {
  return (
    <section className="bg-black py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 sm:mb-16">
          <p className="text-xs font-semibold tracking-[0.24em] text-[#AAFF00]">HOW IT WORKS</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Three steps to the truth
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Step 1 */}
          <div className="w-full rounded-[20px] bg-[#0A0A0A]">
            <div className="relative p-6">
              <div className="absolute right-5 top-5 inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-black/40 px-3 text-sm font-semibold text-white/70">
                1
              </div>
              <h3 className="text-xl font-semibold text-white">Scan your product</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Take a photo or upload an image of any product. Vero's AI reads the NAFDAC number off the packaging instantly.
              </p>

              <div className="mt-12 w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/30 md:-rotate-2 md:translate-y-1">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-black/5">
                    <HugeiconsIcon icon={File02Icon} size={20} color="#111827" strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-black">product_photo.jpg</p>
                    <p className="mt-0.5 text-xs text-black/50">Uploading…</p>
                  </div>
                </div>
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-black/5">
                  <HugeiconsIcon icon={Upload01Icon} size={18} color="#111827" strokeWidth={1.6} />
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-black/60">Progress</span>
                  <span className="text-xs font-medium text-black">80%</span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-black/10">
                  <div className="h-2 w-4/5 rounded-full bg-[#AAFF00]" />
                </div>
              </div>
            </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="w-full rounded-[20px] bg-[#0A0A0A]">
            <div className="relative p-6">
              <div className="absolute right-5 top-5 inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-black/40 px-3 text-sm font-semibold text-white/70">
                2
              </div>
              <h3 className="text-xl font-semibold text-white">Pay per verification</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                One-time payment processed securely via Squad. No subscription, no hidden fees.
              </p>

              <div className="mt-12 w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/30 md:rotate-2 md:translate-y-2">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-black">Payment</p>
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-black/5">
                  <HugeiconsIcon icon={CreditCardIcon} size={18} color="#111827" strokeWidth={1.6} />
                </div>
              </div>

              <div className="mt-5">
                <p className="text-4xl font-semibold tracking-tight text-black">₦500</p>
                <p className="mt-1 text-xs text-black/50">One-time verification fee</p>
              </div>

              <button className="mt-6 w-full rounded-full bg-[#AAFF00] px-4 py-3 text-sm font-semibold text-black">
                Pay Now
              </button>

              <div className="mt-4 flex items-center justify-center gap-2 text-xs text-black/50">
                <HugeiconsIcon icon={AiLockIcon} size={14} color="#6B7280" strokeWidth={1.8} />
                <span>secured by Squad</span>
              </div>
            </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="w-full rounded-[20px] bg-[#0A0A0A]">
            <div className="relative p-6">
              <div className="absolute right-5 top-5 inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-black/40 px-3 text-sm font-semibold text-white/70">
                3
              </div>
              <h3 className="text-xl font-semibold text-white">Get your verification report</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">
                Receive a real-time result pulled directly from the NAFDAC registry. No guessing, just facts.
              </p>

              <div className="mt-12 w-full max-w-sm rounded-2xl border border-black/10 bg-white p-6 shadow-xl shadow-black/30 md:-rotate-1 md:translate-y-1">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-black">NAFDAC</p>
                  <p className="mt-1 text-4xl font-semibold tracking-tight text-black">01-0492</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#AAFF00]/15 px-3 py-1 text-xs font-semibold text-black">
                  <HugeiconsIcon icon={CheckmarkBadge02Icon} size={16} color="#111827" strokeWidth={1.6} />
                  <span>Registered</span>
                </div>
              </div>

              <div className="mt-5 space-y-2 rounded-xl bg-black/[0.03] p-3">
                <div className="flex items-center gap-2 text-sm text-black/70">
                  <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} color="#111827" strokeWidth={1.8} />
                  <span>Manufacturer: verified</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-black/70">
                  <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} color="#111827" strokeWidth={1.8} />
                  <span>Status: active</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-black/70">
                  <HugeiconsIcon icon={CheckmarkCircle01Icon} size={16} color="#111827" strokeWidth={1.8} />
                  <span>Product: authentic</span>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
