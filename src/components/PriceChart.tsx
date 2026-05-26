'use client'

import { motion } from 'framer-motion'
import { NFT } from '@/store/useStore'

interface PriceChartProps {
  nft: NFT
}

export default function PriceChart({ nft }: PriceChartProps) {
  const points = [
    { x: 0, y: 60 },
    { x: 15, y: 45 },
    { x: 30, y: 55 },
    { x: 45, y: 35 },
    { x: 55, y: 40 },
    { x: 70, y: 25 },
    { x: 85, y: 30 },
    { x: 100, y: 20 },
  ]

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaD = pathD + ` L 100 80 L 0 80 Z`

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold mb-4">Price History</h3>
      <div className="relative">
        <svg viewBox="0 0 100 80" className="w-full h-48" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EC4899" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#D946EF" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#D946EF" />
            </linearGradient>
          </defs>

          {[0, 20, 40, 60, 80].map((y) => (
            <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="0.3" />
          ))}

          <motion.path
            d={areaD}
            fill="url(#chartGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />

          <motion.path
            d={pathD}
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />

          {points.map((p, i) => (
            <motion.circle
              key={i}
              cx={p.x}
              cy={p.y}
              r="2"
              fill="#EC4899"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
            />
          ))}
        </svg>

        <div className="flex justify-between text-xs text-white/40 mt-2">
          <span>Jan</span>
          <span>Mar</span>
          <span>Jun</span>
          <span>Sep</span>
          <span>Dec</span>
        </div>
      </div>
    </div>
  )
}
