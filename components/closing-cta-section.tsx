export function ClosingCtaSection() {
  return (
    <section className="bg-[#000]">
      <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-18 sm:px-8 sm:pb-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Stop guessing. Start verifying.
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-white/60 sm:text-base">
            One scan. Real data. Powered by NAFDAC.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="/verify"
              className="w-full rounded-full bg-[#AAFF00] px-6 py-3 text-sm font-semibold text-black text-center transition-colors hover:bg-[#AAFF00]/90 sm:w-auto"
            >
              Verify a Product
            </a>
            <a
              href="#pricing"
              className="w-full rounded-full border border-white/20 bg-transparent px-6 py-3 text-sm font-semibold text-white text-center transition-colors hover:bg-white/5 sm:w-auto"
            >
              See Pricing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
