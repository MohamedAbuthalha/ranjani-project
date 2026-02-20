import { NextRequest, NextResponse } from 'next/server'

// In-memory storage (replace with database in production)
const productStore = [
  {
    id: '1',
    name: 'Premium 400W Solar Panel',
    description: 'High-efficiency monocrystalline solar panel with 25-year warranty',
    price: 850,
    wattage: 400,
    category: 'Residential',
  },
  {
    id: '2',
    name: 'Professional 500W Solar Panel',
    description: 'Commercial-grade solar panel for large installations',
    price: 1050,
    wattage: 500,
    category: 'Commercial',
  },
  {
    id: '3',
    name: 'Economy 300W Solar Panel',
    description: 'Affordable option for budget-conscious customers',
    price: 650,
    wattage: 300,
    category: 'Residential',
  },
  {
    id: '4',
    name: 'Ultra-Efficient 450W Panel',
    description: 'Latest generation with enhanced efficiency and durability',
    price: 950,
    wattage: 450,
    category: 'Premium',
  },
]

let products = [...productStore]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({ products, success: true })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const newProduct = {
      id: Date.now().toString(),
      name: body.name,
      description: body.description || '',
      price: body.price,
      wattage: body.wattage,
      category: body.category || 'Residential',
    }

    products.push(newProduct)

    return NextResponse.json({ product: newProduct, success: true }, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
  }
}

