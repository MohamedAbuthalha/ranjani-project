'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2 } from 'lucide-react'

interface Product {
  id: string
  name: string
  description: string
  price: number
  wattage: number
  category: string
  image?: string
}

export default function ProductCatalog() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/products')
        if (!response.ok) throw new Error('Failed to fetch products')
        const data = await response.json()
        setProducts(data.products || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load products')
        console.error('Error fetching products:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleAddToQuote = (product: Product) => {
    // Store product in sessionStorage and navigate to quote
    const quote = sessionStorage.getItem('quote') ? JSON.parse(sessionStorage.getItem('quote')!) : { items: [] }
    quote.items.push(product)
    sessionStorage.setItem('quote', JSON.stringify(quote))
    router.push('/quote')
  }

  if (loading) {
    return (
      <section id="products" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-center min-h-[400px]">
            <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="products" className="w-full py-12 md:py-24 lg:py-32 bg-slate-50 dark:bg-slate-900">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Our Solar Products
          </h2>
          <p className="max-w-[700px] text-gray-600 dark:text-gray-400 md:text-lg">
            Choose from our range of high-quality solar panels and systems
          </p>
        </div>

        {error ? (
          <div className="text-center text-destructive py-8">
            <p>Error loading products: {error}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Default products will be used for demonstration
            </p>
          </div>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.length > 0 ? (
            products.map((product) => (
              <Card key={product.id} className="flex flex-col hover:shadow-lg transition-shadow">
                {product.image && (
                  <div className="w-full h-40 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900 dark:to-orange-900 rounded-t-lg flex items-center justify-center">
                    <img src={product.image} alt={product.name} className="max-w-full max-h-full object-cover" />
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="line-clamp-2">{product.name}</CardTitle>
                  <CardDescription>{product.category}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground">Power Output</p>
                    <p className="text-lg font-semibold">{product.wattage}W</p>
                  </div>
                  <div className="mb-4">
                    <p className="text-2xl font-bold text-amber-600">${product.price.toLocaleString()}</p>
                  </div>
                  <Button
                    onClick={() => handleAddToQuote(product)}
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90"
                  >
                    Add to Quote
                  </Button>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground">No products available</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
