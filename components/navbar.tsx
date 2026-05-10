'use client'

import * as React from 'react'
import { X } from 'lucide-react'

function FourDotsIcon() {
  return (
    <span className="grid grid-cols-2 gap-1" aria-hidden="true">
      <span className="h-2 w-2 rounded-full bg-lime-400" />
      <span className="h-2 w-2 rounded-full bg-lime-400" />
      <span className="h-2 w-2 rounded-full bg-lime-400" />
      <span className="h-2 w-2 rounded-full bg-lime-400" />
    </span>
  )
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <>
      <nav className="fixed top-0 w-full z-50">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mt-6 flex items-center justify-between bg-transparent">
            {/* Logo */}
            <a href="#" className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded bg-lime-400/90" aria-hidden="true">
                <span className="h-3 w-3 rounded bg-black" />
              </span>
              <span className="text-white text-2xl font-semibold tracking-tight">Vero.</span>
            </a>

            {/* Center Links */}
            <div className="hidden md:flex items-center gap-10">
              <a href="#" className="text-sm text-white/90 hover:text-white transition-colors">
                Home
              </a>
              <a href="#" className="text-sm text-white/90 hover:text-white transition-colors">
                About Us
              </a>
              <a href="#" className="text-sm text-white/90 hover:text-white transition-colors">
                Features
              </a>
              <a href="#" className="text-sm text-white/90 hover:text-white transition-colors">
                Pricing
              </a>
            </div>

            {/* Right */}
            <div className="flex items-center gap-5">
              <a href="/verify" className="hidden md:inline-flex bg-white text-black px-6 py-2.5 rounded-full font-medium text-sm hover:bg-gray-100 transition-colors">
                Verify Now
              </a>

              <button
                type="button"
                className="md:hidden inline-flex items-center justify-center"
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                <FourDotsIcon />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-black">
          <div className="mx-auto max-w-7xl px-6 pt-8">
            <div className="flex items-start justify-between">
              <a href="#" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                <span className="grid h-9 w-9 place-items-center rounded bg-lime-400/90" aria-hidden="true">
                  <span className="h-3 w-3 rounded bg-black" />
                </span>
                <span className="text-white text-2xl font-semibold tracking-tight">Vero.</span>
              </a>

              <button
                type="button"
                aria-label="Close menu"
                className="grid h-12 w-12 place-items-center rounded-md border-2 border-lime-400/80 text-lime-400"
                onClick={() => setMobileOpen(false)}
              >
                <X size={24} />
              </button>
            </div>

            <div className="mt-16">
              <div className="space-y-7 text-xl">
                <a href="#" className="block text-white/90 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
                  Home
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
                  About Us
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
                  Features
                </a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>
                  Pricing
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
