'use client'

import { motion } from 'framer-motion'
import { Filter } from 'lucide-react'
import { useStore } from '@/store/useStore'

const filters = ['All', 'Trending', 'New', 'Collections']

export default function FilterBar() {
  const { selectedFilter, setFilter, searchQuery, setSearchQuery } = useStore()

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-2 bg-xmi-dark-2/50 rounded-xl p-1 border border-xmi-pink/10">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setFilter(filter)}
            className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              selectedFilter === filter ? 'text-white' : 'text-white/50 hover:text-white/80'
            }`}
          >
            {selectedFilter === filter && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-gradient-xmi rounded-lg"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{filter}</span>
          </button>
        ))}
      </div>

      <div className="relative w-full sm:w-80">
        <input
          type="text"
          placeholder="Search NFTs, creators..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-field pl-10"
        />
        <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
      </div>
    </div>
  )
}
