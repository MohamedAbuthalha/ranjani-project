'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full border-t bg-slate-950 text-white">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center font-bold">
                EA
              </div>
              Eastman Addo
            </h3>
            <p className="text-sm text-gray-400">
              Providing premium solar energy solutions for residential and commercial customers.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/#products" className="hover:text-white transition-colors">
                  Products
                </a>
              </li>
              <li>
                <a href="/quote" className="hover:text-white transition-colors">
                  Get Quote
                </a>
              </li>
              <li>
                <a href="/admin" className="hover:text-white transition-colors">
                  Admin
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Installation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Maintenance
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Email: info@eastmanaddo.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Address: 123 Solar Street, Energy City, EC 12345</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <p className="text-sm text-gray-400 text-center">
            &copy; {currentYear} Eastman Addo Solar. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
