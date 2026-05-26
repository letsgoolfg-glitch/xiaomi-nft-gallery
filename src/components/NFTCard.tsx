'use client'

import { motion } from 'framer-motion'
import { Heart, Eye } from 'lucide-react'
import Link from 'next/link'
import { NFT } from '@/store/useStore'
import { formatPrice, formatNumber } from '@/lib/utils'

interface NFTCardProps {
  nft: NFT
  index: number
}

export default function NFTCard({ nft, index }: NFTCardProps) {
  return (
    <motion.div
      className="masonry-item"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
    >
      <Link href={`/nft/${nft.id}`}>
        <div className="glass-card overflow-hidden group cursor-pointer">
          <div className="relative overflow-hidden">
            <img
              src={nft.image}
              alt={nft.name}
              className="w-full object-cover group-hover:scale-110 transition-transform duration-500"
              style={{ minHeight: `${Math.max(180, nft.height * 0.6)}px` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-xmi-dark/80 via-transparent to-transparent" />
            <div className="absolute top-3 right-3 flex gap-2">
              <span className="glass-card px-2 py-1 text-xs flex items-center gap-1">
                <Heart className="w-3 h-3 text-xmi-pink" />
                {formatNumber(nft.likes)}
              </span>
            </div>
            {nft.trending && (
              <div className="absolute top-3 left-3 bg-gradient-xmi px-2 py-1 rounded-full text-xs font-bold">
                🔥 Trending
              </div>
            )}
          </div>

          <div className="p-4">
            <h3 className="font-bold text-sm mb-1 truncate">{nft.name}</h3>
            <p className="text-xs text-white/50 mb-3">{nft.collection}</p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-xmi" />
                <span className="text-xs text-white/70">{nft.creator}</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/50">Price</p>
                <p className="text-sm font-bold gradient-text">{formatPrice(nft.price)}</p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
