import QuoteForm from '@/components/quote-form'

export const metadata = {
  title: 'Get a Quote - Eastman Addo Solar',
  description: 'Request a custom solar quote from Eastman Addo Solar',
}

export default function QuotePage() {
  return (
    <>
      <div className="bg-gradient-to-b from-amber-50 to-white dark:from-slate-950 dark:to-slate-900 py-8">
        <div className="container max-w-7xl mx-auto px-4 md:px-6">
          <h1 className="text-3xl font-bold">Get Your Free Solar Quote</h1>
          <p className="text-muted-foreground mt-2">
            Customize your solar system and request a personalized quote
          </p>
        </div>
      </div>
      <QuoteForm />
    </>
  )
}
