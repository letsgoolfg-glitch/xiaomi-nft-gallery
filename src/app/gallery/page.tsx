'use client'

import { motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import NFTCard from '@/components/NFTCard'
import FilterBar from '@/components/FilterBar'
import { useStore } from '@/store/useStore'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function GalleryPage() {
  const router = useRouter()
  const { isAuthenticated, getFilteredNfts } = useStore()
  const nfts = getFilteredNfts()

  useEffect(() => {
    if (!isAuthenticated) {
      // Allow browsing even without auth for demo
    }
  }, [isAuthenticated])

  return (
    <div className="min-h-screen bg-xmi-dark">
      <Navbar />

      {/* Hero Banner */}
      <div className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-xmi-pink/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-4"
          >
            Explore the <span className="gradient-text">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-lg mx-auto"
          >
            Discover unique Xiaomi device collectibles crafted by top digital artists
          </motion.p>
        </div>
      </div>

      {/* Filter + Gallery */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <FilterBar />

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {nfts.map((nft, i) => (
            <NFTCard key={nft.id} nft={nft} index={i} />
          ))}
        </div>

        {nfts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-white/30 text-lg">No NFTs found matching your criteria</p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
