const LIME = '#AAFF00';

export function SampleReportSection() {
  return (
    <section className="bg-[#000]">
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 pt-18 sm:px-8 sm:pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-xs font-semibold tracking-[0.24em] text-[#AAFF00]">SAMPLE REPORT</div>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
            This is what you get.
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-white/60 sm:text-base">
            Every verification returns a structured report pulled live from the NAFDAC registry.
          </p>
        </div>

        <div className="mt-10 flex justify-center sm:mt-12">
          <div className="w-full max-w-3xl rounded-3xl bg-white p-7 shadow-xl shadow-black/30 sm:p-10">
            <div className="flex items-start gap-4">
              <img
                src="https://otiktpyazqotihijbwhm.supabase.co/storage/v1/object/public/images/5a6051ab-2a5a-46ae-85e6-08d20c800a77-eva.jpg"
                alt="EVA Premium Table Water"
                className="h-20 w-20 shrink-0 rounded-2xl bg-black/10 object-cover"
                loading="lazy"
                decoding="async"
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-lg font-semibold text-black sm:text-xl">
                      EVA PREMIUM TABLE WATER
                    </div>
                    <div className="mt-1 truncate text-sm text-black/60">Nigerian Bottling Company</div>
                  </div>

                  <div className="inline-flex shrink-0 items-center rounded-full bg-[#AAFF00] px-4 py-2 text-sm font-semibold text-black">
                    Registered
                  </div>
                </div>

                <div className="mt-4 inline-flex items-center rounded-full bg-black/5 px-3 py-1 text-xs font-semibold text-black/80">
                  <span className="font-mono">01-0492</span>
                </div>
              </div>
            </div>

            <div className="my-7 h-px w-full bg-black/10" />

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-6">
                <div className="text-sm text-black/60">Registration Status</div>
                <div className="text-sm font-semibold text-black">Active</div>
              </div>
              <div className="flex items-center justify-between gap-6">
                <div className="text-sm text-black/60">Date Approved</div>
                <div className="text-sm font-semibold text-black">2026-03-05</div>
              </div>
              <div className="flex items-center justify-between gap-6">
                <div className="text-sm text-black/60">Expiry Date</div>
                <div className="text-sm font-semibold text-black">2031-03-04</div>
              </div>
              <div className="flex items-center justify-between gap-6">
                <div className="text-sm text-black/60">Product Category</div>
                <div className="text-sm font-semibold text-black">Package Water</div>
              </div>
              <div className="flex items-center justify-between gap-6">
                <div className="text-sm text-black/60">Product Source</div>
                <div className="text-sm font-semibold text-black">Nigerian Products</div>
              </div>
              <div className="flex items-center justify-between gap-6">
                <div className="text-sm text-black/60">Active Ingredient</div>
                <div className="text-sm font-semibold text-black">WATER</div>
              </div>
            </div>

            <div className="my-7 h-px w-full bg-black/10" />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm font-semibold text-black">Verification Score</div>
              <div className="flex w-full flex-col gap-2 sm:max-w-md">
                <div className="h-2 w-full rounded-full bg-black/10">
                  <div className="h-2 rounded-full bg-[#AAFF00]" style={{ width: '94%' }} />
                </div>
                <div className="text-right text-xs font-semibold text-black/80">94/100</div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-2 text-xs text-black/50 sm:flex-row sm:items-center sm:justify-between">
              <div>Verified via NAFDAC registry</div>
              <div>10 May 2026, 10:42 AM</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
