import { NextRequest, NextResponse } from 'next/server'

// Reference to shared products storage
let products: any[] = []

// Initialize products on first use
function initializeProducts() {
  if (products.length === 0) {
    products = [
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
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    initializeProducts()
    const { id } = params
    const product = products.find((p) => p.id === id)

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    return NextResponse.json({ product, success: true })
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json({ error: 'Failed to fetch product' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    initializeProducts()
    const { id } = params
    const body = await request.json()

    const index = products.findIndex((p) => p.id === id)
    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    products[index] = {
      ...products[index],
      name: body.name || products[index].name,
      description: body.description || products[index].description,
      price: body.price || products[index].price,
      wattage: body.wattage || products[index].wattage,
      category: body.category || products[index].category,
    }

    return NextResponse.json({ product: products[index], success: true })
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    initializeProducts()
    const { id } = params

    const index = products.findIndex((p) => p.id === id)
    if (index === -1) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 })
    }

    const deletedProduct = products.splice(index, 1)[0]

    return NextResponse.json({ product: deletedProduct, success: true })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
  }
}
