import { NextRequest, NextResponse } from 'next/server'

// In-memory storage - persists during the session
let quotes: any[] = []

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ quotes, success: true })
  } catch (error) {
    console.error('Error fetching quotes:', error)
    return NextResponse.json({ error: 'Failed to fetch quotes' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const newQuote = {
      id: Date.now().toString(),
      customer: body.customer,
      items: body.items,
      totalPrice: body.totalPrice,
      totalWattage: body.totalWattage,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    quotes.push(newQuote)

    return NextResponse.json({ quote: newQuote, success: true }, { status: 201 })
  } catch (error) {
    console.error('Error creating quote:', error)
    return NextResponse.json({ error: 'Failed to create quote' }, { status: 500 })
  }
}

