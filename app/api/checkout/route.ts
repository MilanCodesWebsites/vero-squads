import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import crypto from 'crypto'

const SQUAD_BASE_URL = 'https://sandbox-api-d.squadco.com'

export async function POST(request: NextRequest) {
  try {
    const { email, nafdac_number } = await request.json()

    if (!email || !nafdac_number) {
      return NextResponse.json(
        { error: 'Email and NAFDAC number are required' },
        { status: 400 }
      )
    }

    // Generate a unique transaction reference
    const transaction_ref = `VERO-${crypto.randomUUID()}`

    // Insert verification record with status pending
    const { error: dbError } = await supabaseAdmin
      .from('verifications')
      .insert({
        email,
        nafdac_number,
        payment_ref: transaction_ref,
        status: 'pending',
      })

    if (dbError) {
      console.error('Supabase insert error:', dbError)
      return NextResponse.json(
        { error: 'Failed to create verification record' },
        { status: 500 }
      )
    }

    // Determine the callback URL (back to /verify with ref)
    const origin = request.headers.get('origin') || request.nextUrl.origin
    const callback_url = `${origin}/verify?ref=${transaction_ref}`

    // Call Squad API to create a payment link
    const squadRes = await fetch(`${SQUAD_BASE_URL}/transaction/initiate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.SQUAD_SECRET_KEY}`,
      },
      body: JSON.stringify({
        amount: 50000, // ₦500 in kobo
        email,
        currency: 'NGN',
        initiate_type: 'inline',
        transaction_ref,
        callback_url,
        customer_name: email.split('@')[0],
        payment_channels: ['transfer'],
        metadata: {
          nafdac_number,
          service: 'vero-verification',
        },
      }),
    })

    const squadData = await squadRes.json()

    if (!squadRes.ok) {
      console.error('Squad API error:', squadData)
      return NextResponse.json(
        { error: 'Failed to create payment link' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      checkout_url: squadData.data.checkout_url,
      transaction_ref,
    })
  } catch (error) {
    console.error('Checkout error:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout' },
      { status: 500 }
    )
  }
}
