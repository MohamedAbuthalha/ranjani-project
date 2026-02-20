'use client'

export default function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-amber-50 to-orange-50 dark:from-slate-950 dark:to-slate-900">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
              Solar Energy Solutions for{' '}
              <span className="bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
                Your Home & Business
              </span>
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-600 dark:text-gray-400 md:text-xl">
              Reduce your energy costs with premium solar panel systems installed by Eastman Addo Solar. 
              Expert installation, lifetime support, and guaranteed performance.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#products"
              className="inline-flex h-10 items-center justify-center rounded-md bg-gradient-to-r from-amber-500 to-orange-600 px-8 text-sm font-medium text-white hover:opacity-90 transition-opacity"
            >
              Browse Products
            </a>
            <a
              href="/quote"
              className="inline-flex h-10 items-center justify-center rounded-md border border-amber-200 bg-white px-8 text-sm font-medium text-amber-600 hover:bg-amber-50 transition-colors dark:border-amber-900 dark:bg-slate-950 dark:text-amber-400"
            >
              Get Free Quote
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
