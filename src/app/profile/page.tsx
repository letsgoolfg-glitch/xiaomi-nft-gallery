'use client'

import { motion } from 'framer-motion'
import { Settings, Copy, ExternalLink, Grid3X3, List, Heart, Activity, Plus, TrendingUp, Eye, ShoppingCart } from 'lucide-react'
import Navbar from '@/components/Navbar'
import NFTCard from '@/components/NFTCard'
import { useStore } from '@/store/useStore'
import { useState } from 'react'
import { formatNumber, getTimeAgo } from '@/lib/utils'
import { useRouter } from 'next/navigation'

const ownedNfts = [
  {
    id: '1', name: 'Xiaomi 14 Ultra Genesis', image: '/nfts/nft1.svg', price: 2.5,
    creator: 'XiaomiLabs', creatorAvatar: '/avatars/a1.svg', description: 'Flagship collectible',
    collection: 'Xiaomi Flagships', properties: [], likes: 342, views: 1520,
    createdAt: '2024-12-01', trending: true, height: 320,
  },
  {
    id: '5', name: 'Xiaomi Pad 6 Hologram', image: '/nfts/nft5.svg', price: 1.7,
    creator: 'TabArtist', creatorAvatar: '/avatars/a5.svg', description: 'Tablet art',
    collection: 'Xiaomi Flagships', properties: [], likes: 234, views: 1100,
    createdAt: '2024-11-10', trending: true, height: 300,
  },
  {
    id: '6', name: 'Mi Home Ecosystem', image: '/nfts/nft6.svg', price: 3.1,
    creator: 'SmartMi', creatorAvatar: '/avatars/a6.svg', description: 'Smart home art',
    collection: 'Smart Home', properties: [], likes: 456, views: 1890,
    createdAt: '2024-10-05', trending: true, height: 340,
  },
]

const createdNfts = [
  {
    id: '8', name: 'Xiaomi Buds 5 Soundwave', image: '/nfts/nft8.svg', price: 0.6,
    creator: 'Mi Fan', creatorAvatar: '/avatars/default.svg', description: 'Sound visualization',
    collection: 'Xiaomi Audio', properties: [], likes: 145, views: 620,
    createdAt: '2024-12-05', trending: false, height: 290,
  },
  {
    id: '10', name: 'Xiaomi Router BE7000', image: '/nfts/nft10.svg', price: 0.5,
    creator: 'Mi Fan', creatorAvatar: '/avatars/default.svg', description: 'WiFi 7 art',
    collection: 'Smart Home', properties: [], likes: 87, views: 340,
    createdAt: '2024-12-10', trending: false, height: 220,
  },
]

const activityData = [
  { type: 'purchase', nft: 'Xiaomi 14 Ultra Genesis', price: '2.50 ETH', time: '2024-12-01', icon: ShoppingCart },
  { type: 'sale', nft: 'Mi Band 9 Cosmic', price: '0.80 ETH', time: '2024-11-28', icon: TrendingUp },
  { type: 'mint', nft: 'Xiaomi Buds 5 Soundwave', price: '-', time: '2024-11-20', icon: Plus },
  { type: 'like', nft: 'SU7 Speed Phantom', price: '-', time: '2024-11-15', icon: Heart },
  { type: 'view', nft: 'CyberDog 2', price: '-', time: '2024-11-10', icon: Eye },
  { type: 'purchase', nft: 'Xiaomi Pad 6 Hologram', price: '1.70 ETH', time: '2024-11-05', icon: ShoppingCart },
  { type: 'mint', nft: 'Xiaomi Router BE7000', price: '-', time: '2024-10-25', icon: Plus },
]

export default function ProfilePage() {
  const router = useRouter()
  const { user, isAuthenticated } = useStore()
  const [activeTab, setActiveTab] = useState<'collected' | 'created' | 'activity'>('collected')

  // Redirect if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-xmi-dark">
        <Navbar />
        <div className="max-w-xl mx-auto px-6 pt-32 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="w-20 h-20 rounded-full bg-xmi-dark-2 border border-xmi-pink/20 mx-auto mb-6 flex items-center justify-center">
              <Settings className="w-8 h-8 text-white/30" />
            </div>
            <h1 className="text-3xl font-black mb-4">Connect to View Profile</h1>
            <p className="text-white/50 mb-8">Sign in to see your collection, created NFTs, and activity.</p>
            <button onClick={() => router.push('/')} className="btn-primary">
              Sign In
            </button>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-xmi-dark">
      <Navbar />

      {/* Profile Header */}
      <div className="relative pt-16">
        {/* Banner */}
        <div className="h-48 md:h-64 bg-gradient-to-r from-xmi-pink/20 via-xmi-fuchsia/20 to-xmi-pink/20 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(236,72,153,0.15),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(217,70,239,0.15),transparent_50%)]" />
        </div>

        {/* Avatar & Info */}
        <div className="max-w-7xl mx-auto px-6 -mt-16 relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6">
            {/* Avatar */}
            <div className="w-32 h-32 rounded-3xl bg-xmi-dark-2 border-4 border-xmi-dark overflow-hidden shadow-xl shadow-xmi-pink/20">
              <div className="w-full h-full bg-gradient-xmi flex items-center justify-center text-4xl font-black text-white">
                {(user?.name || 'M')[0]}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="text-3xl font-black">{user?.name || 'Mi Fan'}</h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-sm text-white/50 font-mono">{user?.wallet || '0x1a2b...9f0e'}</span>
                <button className="text-white/30 hover:text-xmi-pink transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
                <button className="text-white/30 hover:text-xmi-pink transition-colors">
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
              <p className="text-sm text-white/60 mt-2">{user?.bio || 'Xiaomi enthusiast & NFT collector'}</p>
            </div>

            {/* Stats */}
            <div className="flex gap-6">
              {[
                { label: 'Owned', value: 12 },
                { label: 'Created', value: 3 },
                { label: 'Followers', value: 284 },
                { label: 'Following', value: 156 },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-xl font-bold">{formatNumber(stat.value)}</p>
                  <p className="text-xs text-white/40">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <div className="flex gap-1 bg-xmi-dark-2/50 rounded-xl p-1 border border-xmi-pink/10 w-fit mb-8">
          {([
            { key: 'collected', label: 'Collected', icon: Grid3X3, count: 12 },
            { key: 'created', label: 'Created', icon: Plus, count: 3 },
            { key: 'activity', label: 'Activity', icon: Activity, count: 7 },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.key ? 'text-white' : 'text-white/50 hover:text-white/80'
              }`}
            >
              {activeTab === tab.key && (
                <motion.div
                  layoutId="profileTab"
                  className="absolute inset-0 bg-gradient-xmi rounded-lg"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <tab.icon className="w-4 h-4 relative z-10" />
              <span className="relative z-10">{tab.label}</span>
              <span className="relative z-10 text-xs opacity-60">({tab.count})</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'collected' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="masonry-grid pb-20"
          >
            {ownedNfts.map((nft, i) => (
              <NFTCard key={nft.id} nft={nft} index={i} />
            ))}
          </motion.div>
        )}

        {activeTab === 'created' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="masonry-grid pb-20"
          >
            {createdNfts.map((nft, i) => (
              <NFTCard key={nft.id} nft={nft} index={i} />
            ))}
          </motion.div>
        )}

        {activeTab === 'activity' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl pb-20 space-y-3"
          >
            {activityData.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-4 flex items-center gap-4"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  item.type === 'purchase' ? 'bg-xmi-pink/20' :
                  item.type === 'sale' ? 'bg-green-500/20' :
                  item.type === 'mint' ? 'bg-xmi-fuchsia/20' :
                  'bg-white/5'
                }`}>
                  <item.icon className={`w-5 h-5 ${
                    item.type === 'purchase' ? 'text-xmi-pink' :
                    item.type === 'sale' ? 'text-green-400' :
                    item.type === 'mint' ? 'text-xmi-fuchsia' :
                    'text-white/50'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium capitalize">
                    {item.type === 'purchase' ? 'Purchased' :
                     item.type === 'sale' ? 'Sold' :
                     item.type === 'mint' ? 'Minted' :
                     item.type === 'like' ? 'Liked' : 'Viewed'}{' '}
                    <span className="gradient-text">{item.nft}</span>
                  </p>
                  <p className="text-xs text-white/40">{getTimeAgo(item.time)}</p>
                </div>
                {item.price !== '-' && (
                  <p className="font-bold gradient-text">{item.price}</p>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}
