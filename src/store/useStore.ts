import { create } from 'zustand'

export interface NFT {
  id: string
  name: string
  image: string
  price: number
  creator: string
  creatorAvatar: string
  description: string
  collection: string
  properties: { trait: string; value: string }[]
  likes: number
  views: number
  createdAt: string
  trending: boolean
  height: number
}

export interface User {
  name: string
  avatar: string
  wallet: string
  bio: string
  joined: string
  nftsOwned: number
  nftsCreated: number
}

interface AppState {
  user: User | null
  isAuthenticated: boolean
  nfts: NFT[]
  selectedFilter: string
  searchQuery: string
  login: (provider: string) => void
  logout: () => void
  setFilter: (filter: string) => void
  setSearchQuery: (query: string) => void
  getFilteredNfts: () => NFT[]
}

const mockUser: User = {
  name: 'Mi Fan',
  avatar: '/avatars/default.svg',
  wallet: '0x1a2b...9f0e',
  bio: 'Xiaomi enthusiast & NFT collector',
  joined: '2024-03-15',
  nftsOwned: 12,
  nftsCreated: 3,
}

export const useStore = create<AppState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  nfts: [],
  selectedFilter: 'All',
  searchQuery: '',

  login: (provider: string) => {
    set({ user: mockUser, isAuthenticated: true })
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
  },

  setFilter: (filter: string) => {
    set({ selectedFilter: filter })
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query })
  },

  getFilteredNfts: () => {
    const { selectedFilter, searchQuery } = get()
    let filtered = [...mockNfts]

    if (selectedFilter === 'Trending') {
      filtered = filtered.filter((n) => n.trending)
    } else if (selectedFilter === 'New') {
      filtered = filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (n) =>
          n.name.toLowerCase().includes(q) ||
          n.creator.toLowerCase().includes(q) ||
          n.collection.toLowerCase().includes(q)
      )
    }

    return filtered
  },
}))

const mockNfts: NFT[] = [
  {
    id: '1',
    name: 'Xiaomi 14 Ultra Genesis',
    image: '/nfts/nft1.svg',
    price: 2.5,
    creator: 'XiaomiLabs',
    creatorAvatar: '/avatars/a1.svg',
    description: 'The flagship reimagined as digital art. Ultra-premium collectible featuring the iconic Xiaomi 14 Ultra design.',
    collection: 'Xiaomi Flagships',
    properties: [
      { trait: 'Rarity', value: 'Legendary' },
      { trait: 'Device', value: 'Xiaomi 14 Ultra' },
      { trait: 'Edition', value: 'First Edition' },
      { trait: 'Material', value: 'Titanium' },
    ],
    likes: 342,
    views: 1520,
    createdAt: '2024-12-01',
    trending: true,
    height: 320,
  },
  {
    id: '2',
    name: 'Mi Band 9 Cosmic',
    image: '/nfts/nft2.svg',
    price: 0.8,
    creator: 'WearDev',
    creatorAvatar: '/avatars/a2.svg',
    description: 'A cosmic take on the beloved Mi Band series. Glowing with health data visualization.',
    collection: 'Xiaomi Wearables',
    properties: [
      { trait: 'Rarity', value: 'Epic' },
      { trait: 'Device', value: 'Mi Band 9' },
      { trait: 'Theme', value: 'Cosmic' },
      { trait: 'Animation', value: 'Pulse' },
    ],
    likes: 189,
    views: 890,
    createdAt: '2024-11-15',
    trending: true,
    height: 280,
  },
  {
    id: '3',
    name: 'Xiaomi SU7 Speed Phantom',
    image: '/nfts/nft3.svg',
    price: 5.2,
    creator: 'AutoMi',
    creatorAvatar: '/avatars/a3.svg',
    description: 'The Xiaomi SU7 electric supercar captured in its most dynamic form. Speed meets digital art.',
    collection: 'Xiaomi Auto',
    properties: [
      { trait: 'Rarity', value: 'Legendary' },
      { trait: 'Vehicle', value: 'SU7 Max' },
      { trait: 'Speed', value: '265 km/h' },
      { trait: 'Color', value: 'Midnight Blue' },
    ],
    likes: 567,
    views: 2340,
    createdAt: '2024-10-20',
    trending: true,
    height: 360,
  },
  {
    id: '4',
    name: 'Redmi Note 13 Pixel Art',
    image: '/nfts/nft4.svg',
    price: 0.3,
    creator: 'PixelMi',
    creatorAvatar: '/avatars/a4.svg',
    description: 'Retro pixel art tribute to the Redmi Note series. Nostalgic meets modern.',
    collection: 'Xiaomi Pixel Collection',
    properties: [
      { trait: 'Rarity', value: 'Common' },
      { trait: 'Device', value: 'Redmi Note 13' },
      { trait: 'Style', value: 'Pixel Art' },
      { trait: 'Palette', value: '8-bit' },
    ],
    likes: 98,
    views: 450,
    createdAt: '2024-11-01',
    trending: false,
    height: 240,
  },
  {
    id: '5',
    name: 'Xiaomi Pad 6 Hologram',
    image: '/nfts/nft5.svg',
    price: 1.7,
    creator: 'TabArtist',
    creatorAvatar: '/avatars/a5.svg',
    description: 'The Xiaomi Pad 6 floating in holographic space. A blend of productivity and art.',
    collection: 'Xiaomi Flagships',
    properties: [
      { trait: 'Rarity', value: 'Rare' },
      { trait: 'Device', value: 'Xiaomi Pad 6' },
      { trait: 'Effect', value: 'Hologram' },
      { trait: 'Background', value: 'Nebula' },
    ],
    likes: 234,
    views: 1100,
    createdAt: '2024-11-10',
    trending: true,
    height: 300,
  },
  {
    id: '6',
    name: 'Mi Home Ecosystem',
    image: '/nfts/nft6.svg',
    price: 3.1,
    creator: 'SmartMi',
    creatorAvatar: '/avatars/a6.svg',
    description: 'The entire Mi Home smart ecosystem visualized as an interconnected neural network.',
    collection: 'Smart Home',
    properties: [
      { trait: 'Rarity', value: 'Epic' },
      { trait: 'Category', value: 'Smart Home' },
      { trait: 'Devices', value: '42+' },
      { trait: 'Animation', value: 'Network Pulse' },
    ],
    likes: 456,
    views: 1890,
    createdAt: '2024-10-05',
    trending: true,
    height: 340,
  },
  {
    id: '7',
    name: 'Xiaomi TV S Pro 85"',
    image: '/nfts/nft7.svg',
    price: 1.2,
    creator: 'DisplayArt',
    creatorAvatar: '/avatars/a7.svg',
    description: 'Massive display, massive art. The Xiaomi TV S Pro in cinematic glory.',
    collection: 'Xiaomi Entertainment',
    properties: [
      { trait: 'Rarity', value: 'Rare' },
      { trait: 'Device', value: 'TV S Pro 85"' },
      { trait: 'Resolution', value: '4K 144Hz' },
      { trait: 'Scene', value: 'Cinematic' },
    ],
    likes: 178,
    views: 780,
    createdAt: '2024-11-20',
    trending: false,
    height: 260,
  },
  {
    id: '8',
    name: 'Xiaomi Buds 5 Soundwave',
    image: '/nfts/nft8.svg',
    price: 0.6,
    creator: 'AudioMi',
    creatorAvatar: '/avatars/a8.svg',
    description: 'Sound made visible. The Xiaomi Buds 5 audio experience transformed into visual waves.',
    collection: 'Xiaomi Audio',
    properties: [
      { trait: 'Rarity', value: 'Uncommon' },
      { trait: 'Device', value: 'Buds 5 Pro' },
      { trait: 'Visualization', value: 'Soundwave' },
      { trait: 'Frequency', value: 'LDAC' },
    ],
    likes: 145,
    views: 620,
    createdAt: '2024-12-05',
    trending: false,
    height: 290,
  },
  {
    id: '9',
    name: 'Xiaomi Robot CyberDog 2',
    image: '/nfts/nft9.svg',
    price: 4.8,
    creator: 'RobotMi',
    creatorAvatar: '/avatars/a9.svg',
    description: 'The CyberDog 2 in full biomechanical glory. Futuristic robotics meets NFT art.',
    collection: 'Xiaomi Robotics',
    properties: [
      { trait: 'Rarity', value: 'Legendary' },
      { trait: 'Robot', value: 'CyberDog 2' },
      { trait: 'Pose', value: 'Dynamic' },
      { trait: 'Glow', value: 'Neon Blue' },
    ],
    likes: 623,
    views: 2800,
    createdAt: '2024-09-15',
    trending: true,
    height: 380,
  },
  {
    id: '10',
    name: 'Xiaomi Router BE7000',
    image: '/nfts/nft10.svg',
    price: 0.5,
    creator: 'NetArtist',
    creatorAvatar: '/avatars/a10.svg',
    description: 'WiFi 7 visualized as data streams flowing through digital space.',
    collection: 'Smart Home',
    properties: [
      { trait: 'Rarity', value: 'Uncommon' },
      { trait: 'Device', value: 'Router BE7000' },
      { trait: 'Tech', value: 'WiFi 7' },
      { trait: 'Effect', value: 'Data Stream' },
    ],
    likes: 87,
    views: 340,
    createdAt: '2024-12-10',
    trending: false,
    height: 220,
  },
  {
    id: '11',
    name: 'Xiaomi Smart Projector',
    image: '/nfts/nft11.svg',
    price: 1.4,
    creator: 'ProjectMi',
    creatorAvatar: '/avatars/a11.svg',
    description: 'Light beams creating worlds. The Smart Projector in an ethereal setting.',
    collection: 'Xiaomi Entertainment',
    properties: [
      { trait: 'Rarity', value: 'Rare' },
      { trait: 'Device', value: 'Smart Projector' },
      { trait: 'Atmosphere', value: 'Ethereal' },
      { trait: 'Light', value: 'Laser' },
    ],
    likes: 201,
    views: 950,
    createdAt: '2024-11-28',
    trending: false,
    height: 310,
  },
  {
    id: '12',
    name: 'Xiaomi Electric Scooter 5',
    image: '/nfts/nft12.svg',
    price: 0.9,
    creator: 'RideMi',
    creatorAvatar: '/avatars/a12.svg',
    description: 'Urban mobility reimagined. The Electric Scooter cutting through neon cityscapes.',
    collection: 'Xiaomi Mobility',
    properties: [
      { trait: 'Rarity', value: 'Uncommon' },
      { trait: 'Vehicle', value: 'E-Scooter 5' },
      { trait: 'Scene', value: 'Neon City' },
      { trait: 'Speed Effect', value: 'Motion Blur' },
    ],
    likes: 134,
    views: 580,
    createdAt: '2024-12-15',
    trending: false,
    height: 270,
  },
]
