'use client'

import { motion } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Heart, Share2, ExternalLink, Eye, Clock, Tag, Gavel, ShoppingCart, User } from 'lucide-react'
import Navbar from '@/components/Navbar'
import PriceChart from '@/components/PriceChart'
import { useStore, NFT } from '@/store/useStore'
import { formatPrice, formatNumber, getTimeAgo } from '@/lib/utils'
import { useState, useEffect } from 'react'

export default function NFTDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { nfts } = useStore()
  const [nft, setNft] = useState<NFT | null>(null)
  const [liked, setLiked] = useState(false)
  const [bidAmount, setBidAmount] = useState('')
  const [activeTab, setActiveTab] = useState<'details' | 'history' | 'bids'>('details')

  useEffect(() => {
    const id = params.id as string
    // Import mock data directly
    import('@/store/useStore').then((mod) => {
      // Access internal mock data through getFilteredNfts or re-create
      const allNfts = mod.useStore.getState().getFilteredNfts()
      const found = allNfts.find((n) => n.id === id) || null
      setNft(found)
    })
  }, [params.id])

  if (!nft) {
    return (
      <div className="min-h-screen bg-xmi-dark flex items-center justify-center">
        <Navbar />
        <div className="animate-pulse">
          <div className="w-16 h-16 rounded-full bg-gradient-xmi opacity-50" />
        </div>
      </div>
    )
  }

  const priceHistory = [
    { date: 'Jan 2024', price: nft.price * 0.4 },
    { date: 'Mar 2024', price: nft.price * 0.6 },
    { date: 'May 2024', price: nft.price * 0.55 },
    { date: 'Jul 2024', price: nft.price * 0.8 },
    { date: 'Sep 2024', price: nft.price * 0.75 },
    { date: 'Nov 2024', price: nft.price * 0.9 },
    { date: 'Dec 2024', price: nft.price },
  ]

  const mockBids = [
    { bidder: '0x3a4b...7c8d', amount: nft.price * 0.9, time: '2h ago' },
    { bidder: '0x9e0f...1a2b', amount: nft.price * 0.85, time: '5h ago' },
    { bidder: '0x5d6e...3f4a', amount: nft.price * 0.78, time: '1d ago' },
  ]

  return (
    <div className="min-h-screen bg-xmi-dark">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-20 pb-20">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-white/50 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Gallery
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="glass-card overflow-hidden sticky top-24">
              <div className="relative">
                <img
                  src={nft.image}
                  alt={nft.name}
                  className="w-full aspect-square object-cover"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={() => setLiked(!liked)}
                    className="glass-card p-2 hover:bg-xmi-pink/20 transition-colors"
                  >
                    <Heart className={`w-5 h-5 ${liked ? 'fill-xmi-pink text-xmi-pink' : ''}`} />
                  </button>
                  <button className="glass-card p-2 hover:bg-xmi-pink/20 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Collection badge */}
            <div className="inline-flex items-center gap-2 glass-card px-3 py-1.5 text-sm">
              <Tag className="w-4 h-4 text-xmi-fuchsia" />
              {nft.collection}
            </div>

            {/* Title */}
            <h1 className="text-4xl font-black">{nft.name}</h1>

            {/* Creator & Stats */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-xmi flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-white/50">Creator</p>
                  <p className="font-semibold text-sm">{nft.creator}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white/50 text-sm">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" /> {formatNumber(nft.views)}
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4" /> {formatNumber(nft.likes)}
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-white/60 leading-relaxed">{nft.description}</p>

            {/* Price Card */}
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-white/50">Current Price</p>
                  <p className="text-3xl font-black gradient-text">{formatPrice(nft.price)}</p>
                </div>
                <div className="flex items-center gap-1 text-white/40 text-sm">
                  <Clock className="w-4 h-4" />
                  Listed {getTimeAgo(nft.createdAt)}
                </div>
              </div>

              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-primary flex-1 flex items-center justify-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5 relative z-10" />
                  <span className="relative z-10">Buy Now</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-xmi-pink/30 font-semibold hover:bg-xmi-pink/10 transition-colors"
                >
                  <Gavel className="w-5 h-5" />
                  Place Bid
                </motion.button>
              </div>
            </div>

            {/* Properties */}
            <div className="glass-card p-6">
              <h3 className="font-bold mb-4">Properties</h3>
              <div className="grid grid-cols-2 gap-3">
                {nft.properties.map((prop) => (
                  <div key={prop.trait} className="bg-xmi-dark/50 rounded-xl p-3 text-center border border-xmi-pink/10">
                    <p className="text-xs text-xmi-fuchsia font-medium">{prop.trait}</p>
                    <p className="text-sm font-bold mt-1">{prop.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 bg-xmi-dark-2/50 rounded-xl p-1 border border-xmi-pink/10">
              {(['details', 'history', 'bids'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                    activeTab === tab ? 'bg-gradient-xmi text-white' : 'text-white/50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'details' && (
              <div className="glass-card p-6 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Contract Address</span>
                  <span className="flex items-center gap-1 text-xmi-pink">
                    0x1a2b...9f0e <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Token ID</span>
                  <span>#{nft.id.padStart(4, '0')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Blockchain</span>
                  <span>Ethereum</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Creator Royalties</span>
                  <span>7.5%</span>
                </div>
              </div>
            )}

            {activeTab === 'history' && (
              <div className="glass-card p-6 space-y-4">
                {priceHistory.map((entry, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-xmi-pink/20 flex items-center justify-center">
                        <Clock className="w-4 h-4 text-xmi-pink" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{entry.date}</p>
                        <p className="text-xs text-white/40">Price update</p>
                      </div>
                    </div>
                    <p className="font-bold gradient-text">{formatPrice(entry.price)}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'bids' && (
              <div className="glass-card p-6 space-y-4">
                {mockBids.map((bid, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-xmi-fuchsia/20 flex items-center justify-center">
                        <Gavel className="w-4 h-4 text-xmi-fuchsia" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{bid.bidder}</p>
                        <p className="text-xs text-white/40">{bid.time}</p>
                      </div>
                    </div>
                    <p className="font-bold">{formatPrice(bid.amount)}</p>
                  </div>
                ))}

                {/* Bid input */}
                <div className="flex gap-2 pt-2">
                  <input
                    type="number"
                    placeholder={`${nft.price * 0.95} ETH`}
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="input-field flex-1"
                    step="0.01"
                  />
                  <button className="btn-primary">Bid</button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
