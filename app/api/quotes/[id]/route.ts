import { NextRequest, NextResponse } from 'next/server'

// Shared state - in production use a database
let quotesDb: Map<string, any> = new Map()

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    const quote = quotesDb.get(id)
    if (!quote) {
      return NextResponse.json({ error: 'Quote not found' }, { status: 404 })
    }

    const updated = {
      ...quote,
      status: body.status || quote.status,
    }

    quotesDb.set(id, updated)

    return NextResponse.json({ quote: updated, success: true })
  } catch (error) {
    console.error('Error updating quote:', error)
    return NextResponse.json({ error: 'Failed to update quote' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params

    if (!quotesDb.has(id)) {
      return NextResponse.json({ error: 'Quote not found' }, { status: 404 })
    }

    const deletedQuote = quotesDb.get(id)
    quotesDb.delete(id)

    return NextResponse.json({ quote: deletedQuote, success: true })
  } catch (error) {
    console.error('Error deleting quote:', error)
    return NextResponse.json({ error: 'Failed to delete quote' }, { status: 500 })
  }
}

