import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden pt-28">
      {/* Background video */}
      <div className="absolute inset-0">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/placeholder.jpg"
          aria-hidden="true"
        >
          <source src="/hero-background.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-7rem)] max-w-5xl flex-col items-center justify-center px-6 text-center">
        <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-5 py-2.5 text-sm text-white/80 backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-lime-400" aria-hidden="true" />
          <span>Introducing AI-Powered Product Verification</span>
        </div>

        <h1 className="mb-5 text-balance text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
          That product might be fake. Scan it in seconds.
        </h1>

        <p className="mb-9 max-w-2xl text-balance text-base text-white/70 sm:text-lg">
          Vero reads the NAFDAC number off any product, verifies it against the official registry, and tells you exactly what you're holding.
        </p>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a href="/verify" className="bg-lime-400 hover:bg-lime-500 text-black px-8 py-3 rounded-full font-semibold inline-flex items-center gap-2 transition-colors">
            Verify a Product
            <ArrowRight size={18} />
          </a>
          <a href="#pricing" className="bg-white text-black hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-colors inline-flex items-center justify-center">
            See Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
