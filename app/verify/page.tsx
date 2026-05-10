'use client'

import * as React from 'react'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { Upload, Mail, ArrowRight, ArrowLeft, CheckCircle2, Loader2, AlertCircle, Shield, Camera, X, Pencil } from 'lucide-react'
import { supabase } from '@/lib/supabase'

type ExtractionResult = {
  nafdac_number: string | null
  confidence: 'high' | 'medium' | 'low' | 'none'
}

type VerificationResult = {
  product_name?: string
  manufacturer?: string
  registration_status?: string
  date_registered?: string
  expiry_date?: string
  product_category?: string
}

type VerificationRecord = {
  id: string
  status: string
  result: VerificationResult | null
  nafdac_number: string
  email: string
}

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

export default function VerifyPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 size={32} className="animate-spin text-[#AAFF00]" />
      </main>
    }>
      <VerifyContent />
    </Suspense>
  )
}

function VerifyContent() {
  const searchParams = useSearchParams()
  const refParam = searchParams.get('ref')

  // Step management
  const [step, setStep] = React.useState<'upload' | 'payment' | 'processing' | 'result'>(refParam ? 'processing' : 'upload')

  // Upload step state
  const [file, setFile] = React.useState<File | null>(null)
  const [preview, setPreview] = React.useState<string | null>(null)
  const [email, setEmail] = React.useState('')
  const [extracting, setExtracting] = React.useState(false)
  const [extraction, setExtraction] = React.useState<ExtractionResult | null>(null)
  const [nafdacNumber, setNafdacNumber] = React.useState('')
  const [editingNumber, setEditingNumber] = React.useState(false)
  const [dragOver, setDragOver] = React.useState(false)

  // Payment step state
  const [creatingCheckout, setCreatingCheckout] = React.useState(false)
  const [paymentRef, setPaymentRef] = React.useState<string>(refParam || '')

  // Processing / result state
  const [processingStatus, setProcessingStatus] = React.useState<string>('Confirming payment...')
  const [verification, setVerification] = React.useState<VerificationRecord | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  const fileInputRef = React.useRef<HTMLInputElement>(null)

  // --- File handling ---
  const handleFile = (f: File) => {
    if (!ACCEPTED_TYPES.includes(f.type)) {
      setError('Please upload a JPG, PNG, or WebP image.')
      return
    }
    if (f.size > 10 * 1024 * 1024) {
      setError('Image must be under 10MB.')
      return
    }
    setError(null)
    setFile(f)
    setExtraction(null)
    setNafdacNumber('')
    const reader = new FileReader()
    reader.onload = (e) => setPreview(e.target?.result as string)
    reader.readAsDataURL(f)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    if (f) handleFile(f)
  }

  const removeFile = () => {
    setFile(null)
    setPreview(null)
    setExtraction(null)
    setNafdacNumber('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  // --- Extract NAFDAC number ---
  const handleExtract = async () => {
    if (!file || !email) return
    setExtracting(true)
    setError(null)
    try {
      const base64 = preview!.split(',')[1]
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64 }),
      })
      if (!res.ok) throw new Error('Extraction failed')
      const data: ExtractionResult = await res.json()
      setExtraction(data)
      if (data.nafdac_number) {
        setNafdacNumber(data.nafdac_number)
      }
    } catch {
      setError('Failed to extract NAFDAC number. Please try again.')
    } finally {
      setExtracting(false)
    }
  }

  // --- Create checkout ---
  const handleCheckout = async () => {
    if (!nafdacNumber || !email) return
    setCreatingCheckout(true)
    setError(null)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, nafdac_number: nafdacNumber }),
      })
      if (!res.ok) throw new Error('Checkout failed')
      const data = await res.json()
      setPaymentRef(data.transaction_ref)
      // Redirect to Squad checkout
      window.location.href = data.checkout_url
    } catch {
      setError('Failed to create payment. Please try again.')
      setCreatingCheckout(false)
    }
  }

  // --- Poll for result after payment ---
  React.useEffect(() => {
    if (step !== 'processing' || !paymentRef) return

    let cancelled = false
    const poll = async () => {
      try {
        const { data, error: dbError } = await supabase
          .from('verifications')
          .select('*')
          .eq('payment_ref', paymentRef)
          .single()

        if (dbError || !data) return

        if (data.status === 'paid') {
          setProcessingStatus('Payment confirmed. Verifying with NAFDAC registry...')
        } else if (data.status === 'complete') {
          setVerification(data as VerificationRecord)
          setStep('result')
          cancelled = true
        } else if (data.status === 'failed') {
          setError('Verification failed. Please contact support.')
          setVerification(data as VerificationRecord)
          setStep('result')
          cancelled = true
        }
      } catch {
        // Silently retry
      }
    }

    poll()
    const interval = setInterval(() => {
      if (!cancelled) poll()
    }, 3000)

    return () => {
      cancelled = true
      clearInterval(interval)
    }
  }, [step, paymentRef])

  // --- Confidence badge ---
  const confidenceBadge = (c: string) => {
    const map: Record<string, { color: string; label: string }> = {
      high: { color: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30', label: 'High confidence' },
      medium: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', label: 'Medium confidence' },
      low: { color: 'bg-orange-500/20 text-orange-400 border-orange-500/30', label: 'Low confidence' },
      none: { color: 'bg-red-500/20 text-red-400 border-red-500/30', label: 'Not found' },
    }
    const { color, label } = map[c] || map.none
    return <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${color}`}>{label}</span>
  }

  // --- Email validation ---
  const isValidEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

  return (
    <main className="min-h-screen bg-black">
      {/* Header */}
      <nav className="border-b border-white/5">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded bg-lime-400/90">
              <span className="h-3 w-3 rounded bg-black" />
            </span>
            <span className="text-2xl font-semibold tracking-tight text-white">Vero.</span>
          </a>
          <div className="flex items-center gap-2 text-sm text-white/40">
            <Shield size={14} />
            <span>Secured by Squad</span>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-2xl px-6 py-12 sm:py-20">
        {/* Step indicator */}
        {step !== 'result' && (
          <div className="mb-12 flex items-center justify-center gap-3">
            {['Upload & Scan', 'Pay & Verify'].map((label, i) => {
              const stepIndex = step === 'upload' ? 0 : 1
              const isActive = i === stepIndex
              const isComplete = i < stepIndex || step === 'processing'
              return (
                <React.Fragment key={label}>
                  {i > 0 && <div className={`h-px w-12 ${isComplete ? 'bg-[#AAFF00]' : 'bg-white/10'}`} />}
                  <div className="flex items-center gap-2.5">
                    <div className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold transition-all duration-300 ${isComplete ? 'bg-[#AAFF00] text-black' : isActive ? 'border-2 border-[#AAFF00] text-[#AAFF00]' : 'border border-white/20 text-white/30'}`}>
                      {isComplete ? <CheckCircle2 size={16} /> : i + 1}
                    </div>
                    <span className={`hidden text-sm font-medium sm:inline ${isActive || isComplete ? 'text-white' : 'text-white/30'}`}>{label}</span>
                  </div>
                </React.Fragment>
              )
            })}
          </div>
        )}

        {/* --- STEP 1: Upload & Extract --- */}
        {step === 'upload' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Verify a Product</h1>
              <p className="mt-3 text-base text-white/50">Upload a photo of the product. We'll extract the NAFDAC number and verify it.</p>
            </div>

            {/* Upload zone */}
            {!preview ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`group relative cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 ${dragOver ? 'border-[#AAFF00] bg-[#AAFF00]/5' : 'border-white/10 bg-[#0a0a0a] hover:border-white/20 hover:bg-[#0f0f0f]'}`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".jpg,.jpeg,.png,.webp"
                  className="hidden"
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                />
                <div className={`mx-auto mb-4 grid h-16 w-16 place-items-center rounded-2xl transition-colors duration-300 ${dragOver ? 'bg-[#AAFF00]/10' : 'bg-white/5 group-hover:bg-white/10'}`}>
                  <Camera size={28} className={`transition-colors duration-300 ${dragOver ? 'text-[#AAFF00]' : 'text-white/40 group-hover:text-white/60'}`} />
                </div>
                <p className="text-sm font-medium text-white/70">Drag & drop your product image here</p>
                <p className="mt-1.5 text-xs text-white/30">or click to browse · JPG, PNG, WebP · Max 10MB</p>
              </div>
            ) : (
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]">
                <div className="flex items-start gap-4 p-5">
                  <img src={preview} alt="Product preview" className="h-28 w-28 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="truncate text-sm font-medium text-white">{file?.name}</p>
                    <p className="mt-1 text-xs text-white/40">{file ? (file.size / 1024).toFixed(0) + ' KB' : ''}</p>
                    {extraction && (
                      <div className="mt-3">
                        {confidenceBadge(extraction.confidence)}
                      </div>
                    )}
                  </div>
                  <button onClick={removeFile} className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5 text-white/40 transition-colors hover:bg-white/10 hover:text-white">
                    <X size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* Email input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-white/70">Email address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0a0a0a] py-3.5 pl-12 pr-4 text-sm text-white placeholder:text-white/25 outline-none transition-colors focus:border-[#AAFF00]/50 focus:ring-1 focus:ring-[#AAFF00]/20"
                />
              </div>
              <p className="text-xs text-white/30">We'll send your verification report here.</p>
            </div>

            {/* Extracted number display */}
            {extraction && extraction.nafdac_number && (
              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-white/40">Extracted NAFDAC Number</p>
                    {editingNumber ? (
                      <input
                        type="text"
                        value={nafdacNumber}
                        onChange={(e) => setNafdacNumber(e.target.value)}
                        onBlur={() => setEditingNumber(false)}
                        onKeyDown={(e) => e.key === 'Enter' && setEditingNumber(false)}
                        autoFocus
                        className="mt-1 w-40 border-b border-[#AAFF00]/40 bg-transparent text-2xl font-bold tracking-wider text-[#AAFF00] outline-none"
                      />
                    ) : (
                      <p className="mt-1 text-2xl font-bold tracking-wider text-[#AAFF00]">{nafdacNumber}</p>
                    )}
                  </div>
                  <button
                    onClick={() => setEditingNumber(!editingNumber)}
                    className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                    title="Edit number"
                  >
                    <Pencil size={14} />
                  </button>
                </div>
              </div>
            )}

            {extraction && !extraction.nafdac_number && (
              <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5">
                <div className="flex items-start gap-3">
                  <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-400" />
                  <div>
                    <p className="text-sm font-medium text-red-400">No NAFDAC number detected</p>
                    <p className="mt-1 text-xs text-red-400/60">Try a clearer photo or enter the number manually below.</p>
                    <input
                      type="text"
                      value={nafdacNumber}
                      onChange={(e) => setNafdacNumber(e.target.value)}
                      placeholder="e.g. A7-0492"
                      className="mt-3 w-full rounded-lg border border-white/10 bg-[#0a0a0a] px-4 py-2.5 text-sm text-white placeholder:text-white/25 outline-none focus:border-[#AAFF00]/50"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Error display */}
            {error && (
              <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3">
                <AlertCircle size={16} className="shrink-0 text-red-400" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              {!extraction ? (
                <button
                  onClick={handleExtract}
                  disabled={!file || !email || !isValidEmail(email) || extracting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#AAFF00] px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-[#AAFF00]/90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {extracting ? <><Loader2 size={16} className="animate-spin" /> Scanning image...</> : <><Upload size={16} /> Scan Product</>}
                </button>
              ) : (
                <button
                  onClick={() => setStep('payment')}
                  disabled={!nafdacNumber}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#AAFF00] px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-[#AAFF00]/90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Continue to Payment <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        )}

        {/* --- STEP 2: Payment --- */}
        {step === 'payment' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Confirm & Pay</h1>
              <p className="mt-3 text-base text-white/50">Review your details and complete payment to verify the product.</p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden">
              <div className="border-b border-white/5 px-6 py-4">
                <p className="text-xs font-medium uppercase tracking-wider text-white/40">Verification Summary</p>
              </div>
              <div className="space-y-4 px-6 py-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/50">NAFDAC Number</span>
                  <span className="font-mono text-sm font-semibold text-[#AAFF00]">{nafdacNumber}</span>
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/50">Email</span>
                  <span className="text-sm text-white/80">{email}</span>
                </div>
                <div className="h-px bg-white/5" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/50">Amount</span>
                  <span className="text-lg font-bold text-white">₦500</span>
                </div>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3">
                <AlertCircle size={16} className="shrink-0 text-red-400" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
              <button
                onClick={() => setStep('upload')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/5"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button
                onClick={handleCheckout}
                disabled={creatingCheckout}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#AAFF00] px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-[#AAFF00]/90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {creatingCheckout ? <><Loader2 size={16} className="animate-spin" /> Creating checkout...</> : <>Pay ₦500 <ArrowRight size={16} /></>}
              </button>
            </div>
          </div>
        )}

        {/* --- PROCESSING (polling) --- */}
        {step === 'processing' && !verification && (
          <div className="flex flex-col items-center justify-center py-20 animate-in fade-in duration-500">
            <div className="relative mb-8">
              <div className="h-20 w-20 rounded-full border-4 border-white/5" />
              <div className="absolute inset-0 h-20 w-20 animate-spin rounded-full border-4 border-transparent border-t-[#AAFF00]" />
              <div className="absolute inset-0 grid place-items-center">
                <Shield size={24} className="text-[#AAFF00]" />
              </div>
            </div>
            <h2 className="text-xl font-bold text-white">{processingStatus}</h2>
            <p className="mt-2 text-sm text-white/40">This usually takes 15–30 seconds. Don't close this page.</p>

            <div className="mt-10 w-full max-w-sm space-y-3">
              {['Payment confirmed', 'Verifying with NAFDAC...', 'Generating report...'].map((label, i) => {
                const statusOrder = ['Confirming payment...', 'Payment confirmed. Verifying with NAFDAC registry...', 'Sending report...']
                const currentIndex = statusOrder.findIndex(s => processingStatus.includes(s.split('.')[0])) ?? 0
                const isComplete = i < currentIndex
                const isCurrent = i === currentIndex
                return (
                  <div key={label} className={`flex items-center gap-3 rounded-lg px-4 py-2.5 transition-all ${isCurrent ? 'bg-[#AAFF00]/5 border border-[#AAFF00]/20' : 'opacity-40'}`}>
                    {isComplete ? (
                      <CheckCircle2 size={16} className="text-[#AAFF00]" />
                    ) : isCurrent ? (
                      <Loader2 size={16} className="animate-spin text-[#AAFF00]" />
                    ) : (
                      <div className="h-4 w-4 rounded-full border border-white/20" />
                    )}
                    <span className={`text-sm ${isCurrent ? 'text-white font-medium' : 'text-white/50'}`}>{label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* --- RESULT --- */}
        {step === 'result' && verification && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="text-center">
              {verification.status === 'complete' ? (
                <>
                  <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-[#AAFF00]/10">
                    <CheckCircle2 size={32} className="text-[#AAFF00]" />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Verification Complete</h1>
                  <p className="mt-3 text-base text-white/50">Here's your NAFDAC verification report.</p>
                </>
              ) : (
                <>
                  <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-red-500/10">
                    <AlertCircle size={32} className="text-red-400" />
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Verification Failed</h1>
                  <p className="mt-3 text-base text-white/50">We couldn't verify this product. Please contact support.</p>
                </>
              )}
            </div>

            {verification.status === 'complete' && verification.result && (
              <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden">
                <div className="border-b border-white/5 bg-[#AAFF00]/5 px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Shield size={16} className="text-[#AAFF00]" />
                    <p className="text-sm font-semibold text-[#AAFF00]">NAFDAC Verification Report</p>
                  </div>
                </div>
                <div className="divide-y divide-white/5">
                  {[
                    { label: 'NAFDAC Number', value: verification.nafdac_number },
                    { label: 'Product Name', value: verification.result.product_name },
                    { label: 'Manufacturer', value: verification.result.manufacturer },
                    { label: 'Registration Status', value: verification.result.registration_status },
                    { label: 'Date Registered', value: verification.result.date_registered },
                    { label: 'Expiry Date', value: verification.result.expiry_date },
                    { label: 'Product Category', value: verification.result.product_category },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between px-6 py-4">
                      <span className="text-sm text-white/50">{label}</span>
                      <span className="text-sm font-medium text-white text-right max-w-[60%]">{value || '—'}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/5 px-6 py-4">
                  <p className="text-center text-xs text-white/30">Verified via NAFDAC registry by Vero</p>
                </div>
              </div>
            )}

            <div className="text-center">
              <p className="text-sm text-white/40">A copy of this report has been sent to <span className="text-white/70">{verification.email}</span></p>
              <a
                href="/verify"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#AAFF00] px-8 py-3.5 text-sm font-semibold text-black transition-all hover:bg-[#AAFF00]/90"
              >
                Verify Another Product <ArrowRight size={16} />
              </a>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
