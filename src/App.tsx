/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Search, 
  Bell, 
  Home, 
  ShoppingBag, 
  PlusCircle, 
  User, 
  BarChart2,
  TrendingUp,
  LayoutGrid
} from 'lucide-react';
import { motion } from 'motion/react';

// --- Types ---

type Rarity = 'Covert' | 'Classified' | 'Restricted' | 'Mil-Spec';

interface SkinItem {
  id: string;
  name: string;
  weapon: string;
  rarity: Rarity;
  price: number;
  float: string;
  image: string;
}

// --- Mock Data ---

const SKINS: SkinItem[] = [
  {
    id: '1',
    name: 'Dragon Lore',
    weapon: 'AWP',
    rarity: 'Covert',
    price: 12450.00,
    float: '0.0124',
    image: 'https://picsum.photos/seed/cs_awp/400/300'
  },
  {
    id: '2',
    name: 'Howl',
    weapon: 'M4A4',
    rarity: 'Covert',
    price: 8200.50,
    float: '0.0543',
    image: 'https://picsum.photos/seed/cs_m4a4/400/300'
  },
  {
    id: '3',
    name: 'Printstream',
    weapon: 'Desert Eagle',
    rarity: 'Classified',
    price: 450.20,
    float: '0.1245',
    image: 'https://picsum.photos/seed/cs_deagle/400/300'
  },
  {
    id: '4',
    name: 'Neon Rider',
    weapon: 'AK-47',
    rarity: 'Covert',
    price: 120.00,
    float: '0.2104',
    image: 'https://picsum.photos/seed/cs_ak47/400/300'
  },
  {
    id: '5',
    name: 'Hyper Beast',
    weapon: 'M4A1-S',
    rarity: 'Classified',
    price: 85.00,
    float: '0.0823',
    image: 'https://picsum.photos/seed/cs_m4a1/400/300'
  },
  {
    id: '6',
    name: 'Wasteland Rebel',
    weapon: 'AK-47',
    rarity: 'Restricted',
    price: 45.50,
    float: '0.3421',
    image: 'https://picsum.photos/seed/cs_ak_rebel/400/300'
  }
];

// --- Sub-components ---

const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`glass rounded-3xl p-4 hairline-border ${className}`}>
    {children}
  </div>
);

const RarityGlow = ({ rarity }: { rarity: Rarity }) => {
  const colors = {
    'Covert': 'bg-rarity-covert',
    'Classified': 'bg-rarity-classified',
    'Restricted': 'bg-rarity-restricted',
    'Mil-Spec': 'bg-rarity-mil-spec'
  };
  
  return (
    <div className={`absolute inset-0 blur-[40px] opacity-20 transition-opacity group-hover:opacity-40 pointer-events-none rounded-full ${colors[rarity]}`} />
  );
};

const Header = () => (
  <header className="fixed top-0 left-0 right-0 z-50 p-4">
    <div className="mx-auto max-w-lg glass px-6 py-4 flex items-center justify-between rounded-full hairline-border shadow-2xl backdrop-blur-2xl text-white">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-rarity-covert to-rarity-classified flex items-center justify-center shadow-[0_0_15px_rgba(235,75,75,0.5)]">
          <span className="font-display font-bold text-white text-lg">D</span>
        </div>
        <span className="font-display font-bold uppercase italic tracking-wider text-xl">Neat</span>
      </div>
      <div className="flex items-center gap-5">
        <button className="text-white/60 hover:text-white transition-colors">
          <Search size={22} />
        </button>
        <button className="text-white/60 hover:text-white transition-colors relative">
          <Bell size={22} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-rarity-covert rounded-full border border-abyss-end shadow-[0_0_8px_rgba(235,75,75,0.8)]" />
        </button>
      </div>
    </div>
  </header>
);

const Hero = () => (
  <section className="px-5 pt-28 pb-6">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-[40px] aspect-[16/9] shadow-2xl"
    >
      <img 
        src="https://picsum.photos/seed/esports_stage/800/600?blur=2" 
        className="absolute inset-0 w-full h-full object-cover grayscale opacity-50"
        alt="IEM RIO 2026"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/40 to-transparent" />
      
      {/* Internal Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-rarity-restricted/30 blur-[100px]" />

      <div className="absolute inset-0 p-8 flex flex-col justify-end">
        <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-rarity-restricted mb-2 drop-shadow-lg">Global Championship</span>
        <h2 className="font-display text-4xl font-bold uppercase italic leading-none mb-1 text-white">IEM RIO 2026</h2>
        <p className="font-sans text-white/50 text-xs tracking-wide">LEGENDS NEVER DIE • STOCKHOLM 05.21</p>
      </div>
      
      {/* Glass Overlay Element */}
      <div className="absolute top-6 right-6 glass p-2 rounded-2xl hairline-border backdrop-blur-md">
        <TrendingUp size={18} className="text-rarity-covert" />
      </div>
    </motion.div>
  </section>
);

const ItemCard = ({ item }: { item: SkinItem, key?: React.Key }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -5 }}
    className="relative group h-full"
  >
    <GlassCard className="h-full flex flex-col items-center relative overflow-hidden bg-white/[0.03]">
      <RarityGlow rarity={item.rarity} />
      
      {/* Weapon Render Space */}
      <div className="relative w-full aspect-[4/3] flex items-center justify-center mb-4 pt-4">
        <img 
          src={item.image} 
          alt={item.name}
          className="w-4/5 h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)] z-10"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-radial from-white/[0.05] to-transparent scale-75" />
      </div>

      {/* Info Section */}
      <div className="w-full text-left mt-auto">
        <div className="flex items-center gap-1.5 mb-1 text-white/40">
          <div className={`w-1.5 h-1.5 rounded-full ${
            item.rarity === 'Covert' ? 'bg-rarity-covert' : 
            item.rarity === 'Classified' ? 'bg-rarity-classified' :
            item.rarity === 'Restricted' ? 'bg-rarity-restricted' : 'bg-rarity-mil-spec'
          }`} />
          <span className="font-sans text-[10px] font-bold uppercase tracking-wider">
            {item.rarity}
          </span>
        </div>
        
        <h3 className="font-display font-bold uppercase italic text-sm mb-1 line-clamp-1 text-white">{item.name}</h3>
        <p className="font-sans text-xs text-white/30 uppercase tracking-tighter mb-4">{item.weapon}</p>
        
        <div className="flex items-center justify-between border-t border-white/5 pt-3">
          <span className="font-sans font-bold text-lg leading-none text-white">${item.price.toLocaleString()}</span>
          <span className="font-sans text-[9px] text-white/40 border border-white/10 px-1.5 py-0.5 rounded uppercase">{item.float}</span>
        </div>
      </div>
    </GlassCard>
  </motion.div>
);

const BottomNav = () => (
  <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
    <div className="glass px-8 py-5 flex items-center gap-12 rounded-[2.5rem] hairline-border backdrop-blur-3xl shadow-2xl">
      <NavItem icon={<Home size={24} />} active />
      <NavItem icon={<ShoppingBag size={24} />} />
      <NavItem icon={<PlusCircle size={28} />} isMain />
      <NavItem icon={<BarChart2 size={24} />} />
      <NavItem icon={<User size={24} />} />
    </div>
  </nav>
);

const NavItem = ({ icon, active = false, isMain = false }: { icon: React.ReactNode, active?: boolean, isMain?: boolean }) => (
  <button className={`relative flex flex-col items-center justify-center transition-all ${
    isMain ? 'text-rarity-covert' : active ? 'text-white' : 'text-white/40 hover:text-white/70'
  }`}>
    {icon}
    {active && !isMain && (
      <div 
        className="absolute -bottom-2 w-1.5 h-1.5 bg-rarity-covert rounded-full shadow-[0_0_8px_rgba(235,75,75,0.8)]" 
      />
    )}
    {isMain && (
      <div className="absolute -inset-2 bg-rarity-covert/20 blur-xl rounded-full" />
    )}
  </button>
);

// --- Main App ---

export default function App() {
  return (
    <div className="max-w-md mx-auto min-h-screen relative pb-32 font-sans overflow-x-hidden">
      <Header />
      
      <main>
        <Hero />
        
        <div className="px-5 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display text-2xl font-bold uppercase italic tracking-tight underline decoration-rarity-covert/50 decoration-4 underline-offset-8 text-white">Marketplace</h3>
            <button className="glass p-2 rounded-xl hairline-border flex items-center gap-2">
              <LayoutGrid size={16} className="text-white/60" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-white/60 px-1">Filters</span>
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {SKINS.map((skin) => (
              <ItemCard key={skin.id} item={skin} />
            ))}
          </div>
        </div>
      </main>

      <BottomNav />
      
      {/* Background Decals */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10 bg-radial from-rarity-covert/5 to-transparent blur-[120px] opacity-30" />
      <div className="fixed bottom-0 right-0 w-2/3 h-2/3 pointer-events-none -z-10 bg-radial from-rarity-restricted/5 to-transparent blur-[120px] opacity-20" />
    </div>
  );
}
