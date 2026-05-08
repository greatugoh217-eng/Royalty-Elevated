/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronRight, 
  ArrowRight, 
  ShoppingBag, 
  ShieldCheck, 
  Star,
  Smartphone
} from 'lucide-react';

// Custom TikTok Icon as it's not in standard lucide-react but needed
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Collection', href: '#collection' },
  { name: 'Lookbook', href: '#lookbook' },
  { name: 'Contact', href: '#contact' },
];

const SOCIAL_LINKS = [
  { 
    name: 'Instagram', 
    href: 'https://www.Instagram.com/julianahgift488?igsh=MX2bWczcHIlYnhoMg==', 
    icon: Instagram 
  },
  { 
    name: 'WhatsApp', 
    href: 'https://wa.me/2349164425994', 
    icon: MessageCircle 
  },
  { 
    name: 'TikTok', 
    href: 'https://www.tiktok.com/@royal.gift43?_r=1&_t=ZS-95gsLkWr5L6', 
    icon: TikTokIcon 
  },
];

const CATEGORIES = [
  {
    id: 'baggy',
    title: 'Baggy Wears',
    description: 'Oversized tees and cargo pants that define the modern Nigerian street aesthetic.',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'quarter-zips',
    title: 'Quarter Zips',
    description: 'Retro pullovers and vintage sport layers for that timeless look.',
    image: 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'hoodies',
    title: 'Thrift Hoodies',
    description: 'Premium soft-washed hoodies with a history and a vibe.',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'vintage',
    title: 'Thrift Finds',
    description: 'One-of-a-kind denim, jackets, and unique pieces curated with care.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80',
  },
];

const LOOKBOOK_IMAGES = [
  'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f5f0] text-[#2d1e16] font-sans selection:bg-[#8b5e3c] selection:text-white">
      {/* Navigation */}
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <h1 className={`text-xl font-bold tracking-tighter uppercase ${scrolled ? 'text-[#2d1e16]' : 'text-white md:text-[#2d1e16]'}`}>
              Royality <span className="text-[#8b5e3c]">Elevated</span>
            </h1>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium hover:text-[#8b5e3c] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center gap-4 ml-4">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.name} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:scale-110 transition-transform text-[#8b5e3c]"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-[#2d1e16]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-2xl font-bold"
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-6 mt-8">
              {SOCIAL_LINKS.map((social) => (
                <a key={social.name} href={social.href} className="text-[#8b5e3c]">
                  <social.icon size={28} />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=2000&q=80" 
              alt="Nigerian Street Style"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2d1e16]/80 to-transparent" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-[#8b5e3c] text-white text-xs font-bold uppercase tracking-widest mb-6">
                Premium Thrift Curation
              </span>
              <h2 className="text-5xl md:text-8xl font-bold text-white leading-[0.9] tracking-tighter mb-8">
                ROYALITY <br /> ELEVATED
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed font-medium">
                Welcome to Julie's Thrift Stall — curating timeless vintage, baggy streetwear, and retro finds for the Nigerian style icon.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#collection" 
                  className="bg-white text-[#2d1e16] px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-[#8b5e3c] hover:text-white transition-all transform hover:-translate-y-1"
                >
                  Shop Collection <ArrowRight size={20} />
                </a>
                <a 
                  href="https://wa.me/2349164425994" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
                >
                  Message Julie
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80" 
                    alt="Vintage Style"
                    className="rounded-[2rem] shadow-2xl relative z-10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#8b5e3c] rounded-full z-0 flex items-center justify-center text-white font-bold p-4 text-center text-sm">
                    Est. 2026
                  </div>
                </div>
              </motion.div>
              <div>
                <h3 className="text-3xl md:text-5xl font-bold mb-6 italic">Where student style meets timeless charm.</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Julie's Thrift Stall isn't just about selling clothes; it's about curated storytelling. We focus on unique wardrobe pieces, retro looks, and affordable fashion that helps students and young Nigerians express their individuality.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-2xl shadow-sm text-[#8b5e3c]">
                      <ShieldCheck />
                    </div>
                    <div>
                      <h4 className="font-bold">Quality First</h4>
                      <p className="text-sm text-gray-500">Handpicked items, zero compromises.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-2xl shadow-sm text-[#8b5e3c]">
                      <Star />
                    </div>
                    <div>
                      <h4 className="font-bold">Retro Vibz</h4>
                      <p className="text-sm text-gray-500">Authentic vintage from the 90s & 2000s.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Collection Section */}
        <section id="collection" className="py-24 bg-[#eadfce] px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">The Essentials</h2>
                <p className="text-[#8b5e3c] font-bold uppercase tracking-widest text-sm">Curated Categories</p>
              </div>
              <a href="#lookbook" className="hidden md:flex items-center gap-2 font-bold text-sm hover:underline">
                View Full Lookbook <ChevronRight size={16} />
              </a>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {CATEGORIES.map((cat, idx) => (
                <motion.div 
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="relative h-[400px] rounded-3xl overflow-hidden mb-6 shadow-lg">
                    <img 
                      src={cat.image} 
                      alt={cat.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                      <h4 className="text-white text-2xl font-bold">{cat.title}</h4>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {cat.description}
                  </p>
                  <a 
                    href="https://wa.me/2349164425994" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold border-b-2 border-[#8b5e3c] pb-1 hover:gap-3 transition-all"
                  >
                    Check Availability <ChevronRight size={14} />
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Lookbook / Gallery */}
        <section id="lookbook" className="py-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto mb-12 flex items-center justify-center flex-col text-center">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Lookbook</h2>
            <p className="max-w-2xl text-gray-500">Inspiring Nigerian youth to reimagise vintage pieces in the modern day context.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {LOOKBOOK_IMAGES.map((img, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className={`rounded-3xl overflow-hidden md:h-[500px] h-[300px] ${i % 2 !== 0 ? 'md:mt-12' : ''}`}
              >
                <img 
                  src={img} 
                  alt={`Lookbook ${i}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA / Contact Section */}
        <section id="contact" className="py-24 px-6 bg-[#2d1e16] text-white rounded-[4rem] mx-4 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-7xl font-bold mb-8">Stay Connected</h2>
            <p className="text-xl text-white/70 mb-12">
              Follow Julie's Thrift Stall for fresh arrivals, curated drops, and styling updates. We deliver nationwide in Nigeria!
            </p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              {SOCIAL_LINKS.map((social) => (
                <a 
                  key={social.name} 
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-white/10 hover:bg-white/20 px-8 py-4 rounded-full transition-all w-full md:w-auto justify-center"
                >
                  <social.icon />
                  <span className="font-bold">{social.name}</span>
                </a>
              ))}
            </div>

            <div className="mt-20 pt-12 border-t border-white/10 grid md:grid-cols-3 gap-8">
              <div className="flex flex-col items-center gap-4">
                <ShoppingBag className="text-[#8b5e3c]" size={32} />
                <h4 className="font-bold">Fast Delivery</h4>
                <p className="text-white/50 text-sm">Nationwide delivery within 3-5 working days.</p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <MessageCircle className="text-[#8b5e3c]" size={32} />
                <h4 className="font-bold">24/7 Support</h4>
                <p className="text-white/50 text-sm">Send us a DM or WhatsApp message anytime.</p>
              </div>
              <div className="flex flex-col items-center gap-4">
                <Smartphone className="text-[#8b5e3c]" size={32} />
                <h4 className="font-bold">Easy Checkout</h4>
                <p className="text-white/50 text-sm">Order via your favorite social platform.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="text-xl font-bold tracking-tighter uppercase mb-2">
              Royality <span className="text-[#8b5e3c]">Elevated</span>
            </h2>
            <p className="text-sm text-gray-400 font-medium">© 2026 Julie's Thrift Stall. All rights reserved.</p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-gray-500">
            {NAV_LINKS.map(link => (
              <a key={link.name} href={link.href} className="hover:text-[#8b5e3c]">{link.name}</a>
            ))}
          </div>

          <div className="text-xs text-gray-300">
            Handpicked in Nigeria.
          </div>
        </div>
      </footer>
    </div>
  );
}
