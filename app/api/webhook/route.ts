import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    // Read raw body for signature verification
    const rawBody = await request.text()
    const squadSignature = request.headers.get('x-squad-encrypted-body')

    if (!squadSignature) {
      console.error('Missing Squad signature header')
      return NextResponse.json({ status: 'ok' }, { status: 200 })
    }

    // Verify HMAC SHA512 signature
    const hash = crypto
      .createHmac('sha512', process.env.SQUAD_SECRET_KEY!)
      .update(rawBody)
      .digest('hex')
      .toUpperCase()

    if (hash !== squadSignature) {
      console.error('Invalid webhook signature')
      return NextResponse.json({ status: 'ok' }, { status: 200 })
    }

    const payload = JSON.parse(rawBody)
    const transactionRef = payload.Body?.transaction_ref || payload.TransactionRef
    const transactionStatus = payload.Body?.transaction_status

    if (!transactionRef) {
      console.error('No transaction ref in webhook payload')
      return NextResponse.json({ status: 'ok' }, { status: 200 })
    }

    // Only process successful payments
    if (transactionStatus !== 'Success') {
      console.log(`Webhook received for ${transactionRef} with status: ${transactionStatus}`)
      return NextResponse.json({ status: 'ok' }, { status: 200 })
    }

    // Update status to paid
    const { data: verification, error: updateError } = await supabaseAdmin
      .from('verifications')
      .update({
        status: 'paid',
        squad_transaction_ref: payload.TransactionRef,
      })
      .eq('payment_ref', transactionRef)
      .select()
      .single()

    if (updateError || !verification) {
      console.error('Failed to update verification:', updateError)
      return NextResponse.json({ status: 'ok' }, { status: 200 })
    }

    // Call the Express scraper service
    try {
      const scraperRes = await fetch(`${process.env.SCRAPER_API_URL}/scrape`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-scraper-secret': process.env.SCRAPER_API_SECRET!,
        },
        body: JSON.stringify({ nafdac_number: verification.nafdac_number }),
      })

      if (!scraperRes.ok) {
        throw new Error(`Scraper returned ${scraperRes.status}`)
      }

      const scraperData = await scraperRes.json()

      if (!scraperData.ok || !scraperData.data) {
        throw new Error(scraperData.message || 'Scraper returned no data')
      }

      const productData = scraperData.data

      // Update verification with scraped result
      await supabaseAdmin
        .from('verifications')
        .update({
          product_name: productData.product_name || null,
          manufacturer: productData.manufacturer || null,
          result: productData,
          status: 'complete',
        })
        .eq('id', verification.id)

      // Send email report
      const origin = request.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'https://vero.app'
      try {
        await fetch(`${origin}/api/send-report`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ verification_id: verification.id }),
        })
      } catch (emailError) {
        console.error('Failed to send email:', emailError)
        // Don't fail the webhook for email issues
      }
    } catch (scraperError) {
      console.error('Scraper failed:', scraperError)
      // Mark as failed
      await supabaseAdmin
        .from('verifications')
        .update({
          status: 'failed',
          result: { error: 'Failed to verify with NAFDAC registry. Please try again.' },
        })
        .eq('id', verification.id)
    }

    return NextResponse.json({ status: 'ok' }, { status: 200 })
  } catch (error) {
    console.error('Webhook error:', error)
    // Always return 200 for webhooks
    return NextResponse.json({ status: 'ok' }, { status: 200 })
  }
}
