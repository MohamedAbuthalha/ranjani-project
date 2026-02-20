'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { Loader2, Trash2, Smartphone, Banknote } from 'lucide-react'

interface QuoteItem {
  id: string
  name: string
  price: number
  wattage: number
}

interface QuoteFormData {
  name: string
  email: string
  phone: string
  address: string
  message: string
}

export default function QuoteForm() {
  const [items, setItems] = useState<QuoteItem[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod'>('cod')
  const router = useRouter()
  const form = useForm<QuoteFormData>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      address: '',
      message: '',
    },
  })

  useEffect(() => {
    const quote = sessionStorage.getItem('quote')
    if (quote) {
      const parsedQuote = JSON.parse(quote)
      setItems(parsedQuote.items || [])
    }
  }, [])

  const removeItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index)
    setItems(newItems)
    const quote = { items: newItems }
    sessionStorage.setItem('quote', JSON.stringify(quote))
  }

  const totalPrice = items.reduce((sum, item) => sum + item.price, 0)
  const totalWattage = items.reduce((sum, item) => sum + item.wattage, 0)

  const onSubmit = async (data: QuoteFormData) => {
    if (!paymentMethod) {
      toast.error('Please select a payment method')
      return
    }

    try {
      setSubmitting(true)
      const quoteData = {
        customer: data,
        items,
        totalPrice,
        totalWattage,
        paymentMethod,
        status: 'pending',
        createdAt: new Date().toISOString(),
      }

      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quoteData),
      })

      if (!response.ok) {
        throw new Error('Failed to place order')
      }

      // Show payment confirmation
      if (paymentMethod === 'upi') {
        toast.success('Order placed! UPI payment details will be sent to your email.')
      } else {
        toast.success('Order placed! Our team will contact you for payment confirmation.')
      }

      sessionStorage.removeItem('quote')
      form.reset()
      setItems([])
      
      // Redirect after 2 seconds
      setTimeout(() => router.push('/'), 2000)
    } catch (error) {
      console.error('Error submitting order:', error)
      toast.error('Failed to place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-24">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Order Details</CardTitle>
              <CardDescription>
                Fill out the form and choose your payment method
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <Input {...field} required />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <Input {...field} type="email" required />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <Input {...field} type="tel" required />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address</FormLabel>
                          <Input {...field} required />
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Message</FormLabel>
                        <Textarea {...field} rows={4} />
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Payment Methods */}
                  <div className="border-t pt-6">
                    <Label className="text-base font-semibold mb-4 block">Choose Payment Method</Label>
                    <div className="grid gap-3 md:grid-cols-2">
                      <div
                        onClick={() => setPaymentMethod('cod')}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          paymentMethod === 'cod'
                            ? 'border-amber-600 bg-amber-50 dark:bg-amber-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-amber-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-1 ${
                            paymentMethod === 'cod'
                              ? 'border-amber-600 bg-amber-600'
                              : 'border-gray-400'
                          }`}>
                            {paymentMethod === 'cod' && <div className="w-2 h-2 bg-white rounded-full" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 font-semibold">
                              <Banknote className="w-5 h-5 text-amber-600" />
                              Cash on Delivery (COD)
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              Pay when the products are delivered to your location
                            </p>
                          </div>
                        </div>
                      </div>

                      <div
                        onClick={() => setPaymentMethod('upi')}
                        className={`p-4 border rounded-lg cursor-pointer transition-all ${
                          paymentMethod === 'upi'
                            ? 'border-amber-600 bg-amber-50 dark:bg-amber-900/20'
                            : 'border-gray-200 dark:border-gray-700 hover:border-amber-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-1 ${
                            paymentMethod === 'upi'
                              ? 'border-amber-600 bg-amber-600'
                              : 'border-gray-400'
                          }`}>
                            {paymentMethod === 'upi' && <div className="w-2 h-2 bg-white rounded-full" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2 font-semibold">
                              <Smartphone className="w-5 h-5 text-amber-600" />
                              UPI Payment
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                              Pay securely using UPI (Google Pay, PhonePe, Paytm, etc.)
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90 h-12 text-base font-semibold"
                    disabled={submitting || items.length === 0}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      `Place Order (₹${totalPrice.toLocaleString()})`
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.length > 0 ? (
                <>
                  <div className="space-y-3 max-h-[400px] overflow-y-auto">
                    {items.map((item, index) => (
                      <div key={index} className="flex justify-between items-start gap-2 pb-3 border-b last:border-0">
                        <div className="flex-1">
                          <p className="font-semibold text-sm line-clamp-2">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{item.wattage}W</p>
                          <p className="font-semibold text-amber-600 mt-1">₹{item.price.toLocaleString()}</p>
                        </div>
                        <button
                          onClick={() => removeItem(index)}
                          className="text-destructive hover:bg-destructive/10 p-1 rounded"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span>Items:</span>
                      <span className="font-semibold">{items.length}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Total Wattage:</span>
                      <span className="font-semibold">{totalWattage.toLocaleString()}W</span>
                    </div>
                    <div className="flex justify-between text-base font-bold bg-amber-50 dark:bg-amber-900/20 p-3 rounded">
                      <span>Total Amount:</span>
                      <span className="text-amber-600">₹{totalPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <p className="text-sm">No items added to order yet.</p>
                  <a href="/#products" className="text-amber-600 hover:underline text-sm mt-2 block">
                    Browse products
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
