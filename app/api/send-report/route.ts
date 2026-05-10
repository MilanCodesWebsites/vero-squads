import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { supabaseAdmin } from '@/lib/supabase-admin'

const resend = new Resend(process.env.RESEND_API_KEY!)

export async function POST(request: NextRequest) {
  try {
    const { verification_id } = await request.json()

    if (!verification_id) {
      return NextResponse.json(
        { error: 'verification_id is required' },
        { status: 400 }
      )
    }

    // Fetch the full verification record
    const { data: v, error: dbError } = await supabaseAdmin
      .from('verifications')
      .select('*')
      .eq('id', verification_id)
      .single()

    if (dbError || !v) {
      return NextResponse.json(
        { error: 'Verification not found' },
        { status: 404 }
      )
    }

    const result = v.result || {}

    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
<body style="margin:0;padding:0;background-color:#000000;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <div style="max-width:560px;margin:0 auto;padding:40px 24px;">
    
    <!-- Header -->
    <div style="text-align:center;margin-bottom:32px;">
      <div style="display:inline-block;background-color:#AAFF00;border-radius:6px;width:36px;height:36px;line-height:36px;text-align:center;margin-bottom:12px;">
        <span style="display:inline-block;width:12px;height:12px;background-color:#000;border-radius:3px;"></span>
      </div>
      <h1 style="color:#ffffff;font-size:24px;font-weight:700;margin:8px 0 0 0;">Vero Verification Report</h1>
    </div>

    <!-- Status -->
    <div style="background-color:#AAFF001A;border:1px solid #AAFF0033;border-radius:12px;padding:16px;text-align:center;margin-bottom:24px;">
      <p style="color:#AAFF00;font-size:14px;font-weight:600;margin:0;">✓ Verification Complete</p>
    </div>

    <!-- Report Card -->
    <div style="background-color:#0a0a0a;border:1px solid #ffffff1A;border-radius:16px;overflow:hidden;">
      <div style="padding:20px 24px;border-bottom:1px solid #ffffff0D;">
        <p style="color:#ffffff66;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1.5px;margin:0;">Product Details</p>
      </div>

      <div style="padding:0 24px;">
        <div style="padding:16px 0;border-bottom:1px solid #ffffff0D;">
          <p style="color:#ffffff66;font-size:12px;margin:0 0 4px 0;">NAFDAC Number</p>
          <p style="color:#AAFF00;font-size:18px;font-weight:700;letter-spacing:1px;margin:0;">${v.nafdac_number || '—'}</p>
        </div>

        <div style="padding:16px 0;border-bottom:1px solid #ffffff0D;">
          <p style="color:#ffffff66;font-size:12px;margin:0 0 4px 0;">Product Name</p>
          <p style="color:#ffffff;font-size:14px;font-weight:500;margin:0;">${result.product_name || '—'}</p>
        </div>

        <div style="padding:16px 0;border-bottom:1px solid #ffffff0D;">
          <p style="color:#ffffff66;font-size:12px;margin:0 0 4px 0;">Manufacturer</p>
          <p style="color:#ffffff;font-size:14px;font-weight:500;margin:0;">${result.manufacturer || '—'}</p>
        </div>

        <div style="padding:16px 0;border-bottom:1px solid #ffffff0D;">
          <p style="color:#ffffff66;font-size:12px;margin:0 0 4px 0;">Registration Status</p>
          <p style="color:#ffffff;font-size:14px;font-weight:500;margin:0;">${result.registration_status || '—'}</p>
        </div>

        <div style="padding:16px 0;border-bottom:1px solid #ffffff0D;">
          <p style="color:#ffffff66;font-size:12px;margin:0 0 4px 0;">Date Registered</p>
          <p style="color:#ffffff;font-size:14px;font-weight:500;margin:0;">${result.date_registered || '—'}</p>
        </div>

        <div style="padding:16px 0;border-bottom:1px solid #ffffff0D;">
          <p style="color:#ffffff66;font-size:12px;margin:0 0 4px 0;">Expiry Date</p>
          <p style="color:#ffffff;font-size:14px;font-weight:500;margin:0;">${result.expiry_date || '—'}</p>
        </div>

        <div style="padding:16px 0;">
          <p style="color:#ffffff66;font-size:12px;margin:0 0 4px 0;">Product Category</p>
          <p style="color:#ffffff;font-size:14px;font-weight:500;margin:0;">${result.product_category || '—'}</p>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div style="text-align:center;margin-top:32px;padding-top:24px;border-top:1px solid #ffffff0D;">
      <p style="color:#ffffff40;font-size:12px;margin:0;">Verified via NAFDAC registry by Vero</p>
      <p style="color:#ffffff26;font-size:11px;margin:8px 0 0 0;">© 2026 Vero. All rights reserved.</p>
    </div>

  </div>
</body>
</html>`

    await resend.emails.send({
      from: 'Vero <noreply@updates.yondo.lol>',
      to: v.email,
      subject: `Your NAFDAC Verification Report – ${v.nafdac_number}`,
      html,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Send report error:', error)
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    )
  }
}
