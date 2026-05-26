'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Sparkles, ChevronLeft, ChevronRight, Wallet } from 'lucide-react'
import { useStore } from '@/store/useStore'
import { useState, useEffect } from 'react'

const showcaseNfts = [
  { name: 'Xiaomi 14 Ultra Genesis', price: '2.50 ETH', image: '/nfts/nft1.svg', color: '#EC4899' },
  { name: 'SU7 Speed Phantom', price: '5.20 ETH', image: '/nfts/nft3.svg', color: '#D946EF' },
  { name: 'CyberDog 2', price: '4.80 ETH', image: '/nfts/nft9.svg', color: '#7C3AED' },
  { name: 'Mi Home Ecosystem', price: '3.10 ETH', image: '/nfts/nft6.svg', color: '#EC4899' },
  { name: 'Xiaomi Pad 6 Hologram', price: '1.70 ETH', image: '/nfts/nft5.svg', color: '#D946EF' },
]

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="white">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

export default function LoginPage() {
  const router = useRouter()
  const { login } = useStore()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % showcaseNfts.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight })
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  const handleLogin = (provider: string) => {
    login(provider)
    router.push('/gallery')
  }

  return (
    <div className="min-h-screen bg-xmi-dark relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: i % 2 === 0 ? '#EC4899' : '#D946EF',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Mouse-following gradient orb */}
      <div
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #EC4899, transparent)',
          left: mousePos.x * 100 - 192,
          top: mousePos.y * 100 - 192,
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-xmi flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold gradient-text">Xiaomi NFT Verse</h1>
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-5xl md:text-7xl font-black text-center mb-4 leading-tight"
        >
          Enter the{' '}
          <span className="gradient-text">Xiaomi</span>
          <br />
          NFT Verse
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white/50 text-lg mb-12 text-center max-w-md"
        >
          Collect iconic Xiaomi device NFTs. Trade, create, and own a piece of innovation history.
        </motion.p>

        {/* NFT Showcase Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="relative w-full max-w-2xl mb-12"
        >
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + showcaseNfts.length) % showcaseNfts.length)}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-xmi-pink/20 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative h-72 w-72 md:h-80 md:w-80">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotateY: 15 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0 rounded-3xl overflow-hidden"
                  style={{
                    boxShadow: `0 0 60px ${showcaseNfts[currentSlide].color}40`,
                  }}
                >
                  <img
                    src={showcaseNfts[currentSlide].image}
                    alt={showcaseNfts[currentSlide].name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                    <p className="font-bold text-sm">{showcaseNfts[currentSlide].name}</p>
                    <p className="gradient-text font-bold">{showcaseNfts[currentSlide].price}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % showcaseNfts.length)}
              className="w-10 h-10 rounded-full glass-card flex items-center justify-center hover:bg-xmi-pink/20 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Carousel dots */}
          <div className="flex justify-center gap-2 mt-6">
            {showcaseNfts.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2 rounded-full transition-all ${
                  i === currentSlide ? 'w-8 bg-gradient-xmi' : 'w-2 bg-white/20'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Social Login Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col gap-3 w-full max-w-xs"
        >
          <button
            onClick={() => handleLogin('google')}
            className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-white text-gray-900 font-semibold hover:bg-gray-100 transition-colors"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <button
            onClick={() => handleLogin('github')}
            className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-[#24292e] text-white font-semibold hover:bg-[#2d333b] transition-colors border border-white/10"
          >
            <GitHubIcon />
            Continue with GitHub
          </button>

          <button
            onClick={() => handleLogin('x')}
            className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-black text-white font-semibold hover:bg-gray-900 transition-colors border border-white/10"
          >
            <XIcon />
            Continue with X
          </button>

          <div className="flex items-center gap-4 my-2">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-white/30">or connect wallet</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <button
            onClick={() => handleLogin('wallet')}
            className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl border border-xmi-pink/30 text-white font-semibold hover:bg-xmi-pink/10 transition-colors"
          >
            <Wallet className="w-5 h-5" />
            Connect Wallet
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex gap-12 mt-16 mb-8"
        >
          {[
            { label: 'Collectibles', value: '10K+' },
            { label: 'Creators', value: '2.5K' },
            { label: 'Trades', value: '50K+' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl font-bold gradient-text">{stat.value}</p>
              <p className="text-xs text-white/40 mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
