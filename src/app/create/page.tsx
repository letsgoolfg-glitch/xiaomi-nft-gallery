'use client'

import { motion } from 'framer-motion'
import { Upload, ImagePlus, Plus, X, Sparkles, Info } from 'lucide-react'
import Navbar from '@/components/Navbar'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Property {
  trait: string
  value: string
}

export default function CreatePage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [collection, setCollection] = useState('')
  const [royalty, setRoyalty] = useState(7.5)
  const [properties, setProperties] = useState<Property[]>([{ trait: '', value: '' }])
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [minting, setMinting] = useState(false)
  const [minted, setMinted] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    }
  }

  const addProperty = () => {
    setProperties([...properties, { trait: '', value: '' }])
  }

  const removeProperty = (index: number) => {
    setProperties(properties.filter((_, i) => i !== index))
  }

  const updateProperty = (index: number, field: 'trait' | 'value', val: string) => {
    const updated = [...properties]
    updated[index][field] = val
    setProperties(updated)
  }

  const handleMint = async () => {
    setMinting(true)
    await new Promise((r) => setTimeout(r, 2000))
    setMinting(false)
    setMinted(true)
  }

  if (minted) {
    return (
      <div className="min-h-screen bg-xmi-dark">
        <Navbar />
        <div className="max-w-xl mx-auto px-6 pt-32 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', bounce: 0.5 }}
            className="w-24 h-24 rounded-full bg-gradient-xmi mx-auto mb-6 flex items-center justify-center"
          >
            <Sparkles className="w-12 h-12 text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl font-black mb-4"
          >
            NFT <span className="gradient-text">Minted!</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/50 mb-8"
          >
            Your {name || 'NFT'} has been successfully created and added to the blockchain.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex gap-4 justify-center"
          >
            <button onClick={() => router.push('/gallery')} className="btn-primary">
              View Gallery
            </button>
            <button
              onClick={() => {
                setMinted(false)
                setName('')
                setDescription('')
                setPreviewUrl(null)
                setProperties([{ trait: '', value: '' }])
              }}
              className="px-6 py-3 rounded-xl border border-xmi-pink/30 hover:bg-xmi-pink/10 transition-colors"
            >
              Create Another
            </button>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-xmi-dark">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 pt-24 pb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black mb-2">
            Create <span className="gradient-text">NFT</span>
          </h1>
          <p className="text-white/50 mb-10">Mint your Xiaomi device collectible</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Upload */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-6"
          >
            {/* File Upload */}
            <div
              className={`glass-card p-8 border-2 border-dashed transition-colors cursor-pointer ${
                isDragging ? 'border-xmi-pink bg-xmi-pink/5' : 'border-white/10'
              }`}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => document.getElementById('fileInput')?.click()}
            >
              {previewUrl ? (
                <div className="relative">
                  <img src={previewUrl} alt="Preview" className="w-full rounded-xl" />
                  <button
                    onClick={(e) => { e.stopPropagation(); setPreviewUrl(null) }}
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center hover:bg-black/80"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-xmi-pink/10 mx-auto mb-4 flex items-center justify-center">
                    <ImagePlus className="w-8 h-8 text-xmi-pink" />
                  </div>
                  <p className="font-semibold mb-1">Drop your file here</p>
                  <p className="text-sm text-white/40">PNG, JPG, GIF, SVG, WEBP. Max 50MB.</p>
                  <button className="btn-primary mt-4 text-sm">
                    <Upload className="w-4 h-4 inline mr-2 relative z-10" />
                    <span className="relative z-10">Choose File</span>
                  </button>
                </div>
              )}
              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>

            {/* Preview hint */}
            <div className="flex items-start gap-2 glass-card p-4 text-sm text-white/50">
              <Info className="w-4 h-4 mt-0.5 text-xmi-fuchsia flex-shrink-0" />
              <p>For best results, upload high-resolution images. Square dimensions (1:1 ratio) recommended.</p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Name *</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Xiaomi 14 Ultra Genesis"
                className="input-field"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your NFT..."
                rows={4}
                className="input-field resize-none"
              />
            </div>

            {/* Collection */}
            <div>
              <label className="block text-sm font-medium mb-2">Collection</label>
              <select
                value={collection}
                onChange={(e) => setCollection(e.target.value)}
                className="input-field"
              >
                <option value="">Select collection</option>
                <option value="flagships">Xiaomi Flagships</option>
                <option value="wearables">Xiaomi Wearables</option>
                <option value="auto">Xiaomi Auto</option>
                <option value="smarthome">Smart Home</option>
                <option value="audio">Xiaomi Audio</option>
                <option value="robotics">Xiaomi Robotics</option>
                <option value="custom">Create New Collection</option>
              </select>
            </div>

            {/* Royalty */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Royalty: <span className="gradient-text">{royalty}%</span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                step="0.5"
                value={royalty}
                onChange={(e) => setRoyalty(parseFloat(e.target.value))}
                className="w-full accent-xmi-pink"
              />
              <div className="flex justify-between text-xs text-white/30 mt-1">
                <span>0%</span>
                <span>15%</span>
              </div>
            </div>

            {/* Properties */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Properties</label>
                <button
                  onClick={addProperty}
                  className="text-xs text-xmi-pink flex items-center gap-1 hover:text-xmi-fuchsia transition-colors"
                >
                  <Plus className="w-3 h-3" /> Add
                </button>
              </div>
              <div className="space-y-2">
                {properties.map((prop, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Trait"
                      value={prop.trait}
                      onChange={(e) => updateProperty(i, 'trait', e.target.value)}
                      className="input-field flex-1"
                    />
                    <input
                      type="text"
                      placeholder="Value"
                      value={prop.value}
                      onChange={(e) => updateProperty(i, 'value', e.target.value)}
                      className="input-field flex-1"
                    />
                    {properties.length > 1 && (
                      <button
                        onClick={() => removeProperty(i)}
                        className="px-3 rounded-xl border border-white/10 hover:border-red-500/50 hover:bg-red-500/10 transition-colors"
                      >
                        <X className="w-4 h-4 text-white/50" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Mint Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleMint}
              disabled={!name || minting}
              className="btn-primary w-full py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {minting ? (
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Minting...
                </span>
              ) : (
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Mint NFT
                </span>
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
