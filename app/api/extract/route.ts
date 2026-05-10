import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! })

export async function POST(request: NextRequest) {
  try {
    const { image } = await request.json()

    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 })
    }

    const prompt = `You are analyzing a product image to extract a NAFDAC registration number. 
NAFDAC numbers follow this format: two letters or numbers, a hyphen, then four numbers. Example: A7-0492, 01-0681.
Look carefully at the product packaging for any NAFDAC registration number.
Return ONLY a JSON object: { "nafdac_number": "XX-XXXX", "confidence": "high/medium/low" }
If no number is found return: { "nafdac_number": null, "confidence": "none" }`

    const response = await ai.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: [
        {
          role: 'user',
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType: 'image/jpeg',
                data: image,
              },
            },
          ],
        },
      ],
    })

    const responseText = response.text ?? ''

    // Parse the JSON from Gemini's response (may contain markdown code fences)
    const jsonMatch = responseText.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return NextResponse.json(
        { nafdac_number: null, confidence: 'none' },
        { status: 200 }
      )
    }

    const parsed = JSON.parse(jsonMatch[0])

    return NextResponse.json({
      nafdac_number: parsed.nafdac_number || null,
      confidence: parsed.confidence || 'none',
    })
  } catch (error) {
    console.error('Extract error:', error)
    return NextResponse.json(
      { error: 'Failed to process image' },
      { status: 500 }
    )
  }
}
