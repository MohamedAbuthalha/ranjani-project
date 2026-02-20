'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container flex h-14 max-w-7xl items-center justify-between mx-auto px-4 md:px-6">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <div className="w-8 h-8 bg-gradient-to-br from-amber-500 to-orange-600 rounded-lg flex items-center justify-center text-white font-bold">
              EA
            </div>
            <span className="hidden md:inline">Eastman Addo Solar</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/#products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Products
          </Link>
          <Link href="/quote" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Get Quote
          </Link>
          <Link href="/admin" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Admin
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-14 left-0 right-0 border-b bg-background md:hidden">
            <div className="flex flex-col gap-2 p-4">
              <Link href="/" className="px-3 py-2 text-sm font-medium hover:bg-accent rounded-md">
                Home
              </Link>
              <Link href="/#products" className="px-3 py-2 text-sm font-medium hover:bg-accent rounded-md">
                Products
              </Link>
              <Link href="/quote" className="px-3 py-2 text-sm font-medium hover:bg-accent rounded-md">
                Get Quote
              </Link>
              <Link href="/admin" className="px-3 py-2 text-sm font-medium hover:bg-accent rounded-md">
                Admin
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
