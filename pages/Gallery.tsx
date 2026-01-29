import React, { useState } from 'react';
import { Section, Reveal, Lightbox } from '../components/Components';
import { SERVICES } from '../constants'; // Reusing service images for demo

const GALLERY_IMAGES = [
  ...SERVICES.map((s, i) => ({ id: i, src: s.image, category: s.category })),
  { id: 10, src: 'https://picsum.photos/id/1027/600/800', category: 'Makeup' },
  { id: 11, src: 'https://picsum.photos/id/64/600/800', category: 'Bridal' },
  { id: 12, src: 'https://picsum.photos/id/832/600/800', category: 'Bridal' },
  { id: 13, src: 'https://picsum.photos/id/338/600/800', category: 'Hair' },
];

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Hair', 'Makeup', 'Bridal', 'Nails'];

  const displayedImages = filter === 'All' ? GALLERY_IMAGES : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <div className="pt-24 bg-ivory min-h-screen">
      <Section>
        <h1 className="font-serif text-5xl font-bold text-center mb-8">Our Portfolio</h1>
        
        {/* Filters */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-sm uppercase tracking-widest font-bold pb-2 border-b-2 transition-all ${filter === cat ? 'text-charcoal border-neonOrchid' : 'text-stone-400 border-transparent hover:text-stone-600'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-ish Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {displayedImages.map((img) => (
             <div 
               key={img.id} 
               className="break-inside-avoid relative group rounded-2xl overflow-hidden cursor-pointer"
               onClick={() => setSelectedImage(img.src)}
             >
                <img src={img.src} alt={img.category} className="w-full h-auto transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <p className="text-white font-serif tracking-widest uppercase text-sm border border-white px-4 py-2">View</p>
                </div>
             </div>
          ))}
        </div>
      </Section>
      <Lightbox isOpen={!!selectedImage} image={selectedImage || ''} onClose={() => setSelectedImage(null)} />
    </div>
  );
};
