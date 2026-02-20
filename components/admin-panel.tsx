'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { toast } from 'sonner'
import { Edit2, Trash2, Plus, Loader2, LogOut } from 'lucide-react'

interface Product {
  id: string
  name: string
  description: string
  price: number
  wattage: number
  category: string
}

interface Quote {
  id: string
  customer: {
    name: string
    email: string
    phone: string
    address: string
  }
  totalPrice: number
  totalWattage: number
  status: string
  createdAt: string
  items: Array<{ name: string; price: number }>
  paymentMethod?: string
}

export default function AdminPanel() {
  const [products, setProducts] = useState<Product[]>([])
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const router = useRouter()

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    wattage: '',
    category: '',
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)
      const [productsRes, quotesRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/quotes'),
      ])

      if (productsRes.ok) {
        const data = await productsRes.json()
        setProducts(data.products || [])
      }

      if (quotesRes.ok) {
        const data = await quotesRes.json()
        setQuotes(data.quotes || [])
      }
    } catch (error) {
      console.error('Error loading data:', error)
      toast.error('Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    router.push('/admin/login')
  }

  const handleProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.price || !formData.wattage) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      setSubmitting(true)
      const method = editingId ? 'PUT' : 'POST'
      const url = editingId ? `/api/products/${editingId}` : '/api/products'

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          wattage: parseInt(formData.wattage),
          category: formData.category,
        }),
      })

      if (!response.ok) throw new Error('Failed to save product')

      toast.success(editingId ? 'Product updated' : 'Product created')
      setFormData({ name: '', description: '', price: '', wattage: '', category: '' })
      setEditingId(null)
      loadData()
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to save product')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure?')) return

    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Failed to delete')
      toast.success('Product deleted')
      loadData()
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to delete product')
    }
  }

  const handleEditProduct = (product: Product) => {
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      wattage: product.wattage.toString(),
      category: product.category,
    })
    setEditingId(product.id)
  }

  const handleUpdateQuoteStatus = async (quoteId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/quotes/${quoteId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      })

      if (!response.ok) throw new Error('Failed to update')
      toast.success('Quote status updated')
      loadData()
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to update quote')
    }
  }

  if (loading) {
    return (
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12 flex items-center justify-center min-h-[600px]">
        <Loader2 className="w-8 h-8 animate-spin text-amber-600" />
      </div>
    )
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <p className="text-muted-foreground">Manage products and customer quotes</p>
        </div>
        <Button variant="destructive" onClick={handleLogout} className="gap-2">
          <LogOut className="w-4 h-4" />
          Logout
        </Button>
      </div>

      <Tabs defaultValue="products" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="products">Products ({products.length})</TabsTrigger>
          <TabsTrigger value="quotes">Quotes ({quotes.length})</TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{editingId ? 'Edit Product' : 'Add New Product'}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleProductSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Product Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      placeholder="e.g., Residential, Commercial"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="price">Price () *</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="wattage">Wattage (W) *</Label>
                    <Input
                      id="wattage"
                      type="number"
                      value={formData.wattage}
                      onChange={(e) => setFormData({ ...formData, wattage: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="submit"
                    className="bg-amber-600 hover:bg-amber-700"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        {editingId ? 'Update Product' : 'Add Product'}
                      </>
                    )}
                  </Button>
                  {editingId && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setEditingId(null)
                        setFormData({ name: '', description: '', price: '', wattage: '', category: '' })
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Products List</CardTitle>
            </CardHeader>
            <CardContent>
              {products.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="border-b">
                      <tr>
                        <th className="text-left py-2 px-3">Name</th>
                        <th className="text-left py-2 px-3">Category</th>
                        <th className="text-right py-2 px-3">Wattage</th>
                        <th className="text-right py-2 px-3">Price</th>
                        <th className="text-right py-2 px-3">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id} className="border-b hover:bg-accent">
                          <td className="py-3 px-3">{product.name}</td>
                          <td className="py-3 px-3">{product.category}</td>
                          <td className="text-right py-3 px-3">{product.wattage}W</td>
                          <td className="text-right py-3 px-3">{product.price.toLocaleString()}</td>
                          <td className="text-right py-3 px-3">
                            <div className="flex gap-2 justify-end">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEditProduct(product)}
                              >
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDeleteProduct(product.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">No products yet. Create one above.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Quotes Tab */}
        <TabsContent value="quotes">
          <Card>
            <CardHeader>
              <CardTitle>Customer Quotes</CardTitle>
              <CardDescription>Manage customer quote requests</CardDescription>
            </CardHeader>
            <CardContent>
              {quotes.length > 0 ? (
                <div className="space-y-4">
                  {quotes.map((quote) => (
                    <Card key={quote.id} className="p-4">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div>
                          <h4 className="font-semibold">{quote.customer.name}</h4>
                          <p className="text-sm text-muted-foreground">{quote.customer.email}</p>
                          <p className="text-sm text-muted-foreground">{quote.customer.phone}</p>
                          <p className="text-sm text-muted-foreground">{quote.customer.address}</p>
                          {quote.paymentMethod && (
                            <p className="text-sm font-semibold mt-2 text-amber-600">
                              Payment: {quote.paymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'}
                            </p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-amber-600">{quote.totalPrice.toLocaleString()}</p>
                          <p className="text-sm text-muted-foreground">{quote.totalWattage.toLocaleString()}W</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {quote.items.length} items
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex gap-2 flex-wrap">
                        <Button
                          size="sm"
                          variant={quote.status === 'approved' ? 'default' : 'outline'}
                          onClick={() => handleUpdateQuoteStatus(quote.id, 'approved')}
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant={quote.status === 'pending' ? 'default' : 'outline'}
                          onClick={() => handleUpdateQuoteStatus(quote.id, 'pending')}
                        >
                          Pending
                        </Button>
                        <Button
                          size="sm"
                          variant={quote.status === 'rejected' ? 'destructive' : 'outline'}
                          onClick={() => handleUpdateQuoteStatus(quote.id, 'rejected')}
                        >
                          Reject
                        </Button>
                      </div>

                      <p className="text-xs text-muted-foreground mt-2">
                        Created: {new Date(quote.createdAt).toLocaleString()}
                      </p>
                    </Card>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">No quotes yet.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
