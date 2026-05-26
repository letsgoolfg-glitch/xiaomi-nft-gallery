'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-xmi-dark/80 backdrop-blur-xl border-b border-xmi-pink/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-xmi-pink" />
          <span className="text-xl font-bold gradient-text">Xiaomi NFT Verse</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/gallery" className="text-sm text-white/70 hover:text-xmi-pink transition-colors">Gallery</Link>
          <Link href="/create" className="text-sm text-white/70 hover:text-xmi-pink transition-colors">Create</Link>
          <Link href="/profile" className="text-sm text-white/70 hover:text-xmi-pink transition-colors">Profile</Link>
        </div>

        <Link href="/gallery">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <span>Explore</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </Link>
      </div>
    </nav>
  )
}
