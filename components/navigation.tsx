'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 font-serif text-2xl font-bold tracking-tight text-foreground hover:text-accent transition-colors">
            STYLENOVA
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium hover:text-accent transition-colors">
              소개
            </a>
            <a href="#collections" className="text-sm font-medium hover:text-accent transition-colors">
              컬렉션
            </a>
            <a href="#contact" className="text-sm font-medium hover:text-accent transition-colors">
              문의
            </a>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button className="relative p-2 hover:text-accent transition-colors">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <a href="#about" className="block px-2 py-2 text-sm font-medium hover:text-accent">
              소개
            </a>
            <a href="#collections" className="block px-2 py-2 text-sm font-medium hover:text-accent">
              컬렉션
            </a>
            <a href="#contact" className="block px-2 py-2 text-sm font-medium hover:text-accent">
              문의
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
