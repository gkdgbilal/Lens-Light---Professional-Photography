'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';

const categories = ['All', 'Editorial', 'Portrait', 'Wedding', 'Commercial'];

const images = [
  { id: 1, category: 'Editorial', src: 'https://picsum.photos/seed/editorial1/800/1200', alt: 'Editorial Shoot' },
  { id: 2, category: 'Portrait', src: 'https://picsum.photos/seed/portrait1/800/800', alt: 'Studio Portrait' },
  { id: 3, category: 'Wedding', src: 'https://picsum.photos/seed/wedding1/1200/800', alt: 'Wedding Ceremony' },
  { id: 4, category: 'Commercial', src: 'https://picsum.photos/seed/commercial1/800/1000', alt: 'Product Photography' },
  { id: 5, category: 'Editorial', src: 'https://picsum.photos/seed/editorial2/1000/800', alt: 'Fashion Editorial' },
  { id: 6, category: 'Portrait', src: 'https://picsum.photos/seed/portrait2/800/1200', alt: 'Outdoor Portrait' },
  { id: 7, category: 'Wedding', src: 'https://picsum.photos/seed/wedding2/800/800', alt: 'Couple Shoot' },
  { id: 8, category: 'Commercial', src: 'https://picsum.photos/seed/commercial2/1200/800', alt: 'Brand Campaign' },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredImages =
    activeCategory === 'All' ? images : images.filter((img) => img.category === activeCategory);

  return (
    <section id="portfolio" className="py-32 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h2 className="font-serif text-5xl md:text-7xl font-light tracking-tighter mb-4">
            Selected <span className="italic text-white/70">Works</span>
          </h2>
          <p className="text-white/50 max-w-md text-sm leading-relaxed">
            A curated collection of moments captured through the lens. Exploring the intersection of light, emotion, and storytelling.
          </p>
        </div>

        {/* Filter Navigation */}
        <nav className="flex flex-wrap gap-4 md:gap-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`text-xs uppercase tracking-widest transition-colors duration-300 ${
                activeCategory === category ? 'text-white border-b border-white pb-1' : 'text-white/40 hover:text-white/80'
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>

      {/* Masonry Grid */}
      <motion.div
        layout
        className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        {filteredImages.map((image) => (
          <motion.div
            key={image.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative group overflow-hidden rounded-sm break-inside-avoid"
          >
            <div className="relative w-full h-auto aspect-[3/4] sm:aspect-auto">
              <Image
                src={image.src}
                alt={image.alt}
                width={800}
                height={1200}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <span className="text-xs uppercase tracking-[0.2em] text-white">
                View Project
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
