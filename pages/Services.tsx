import React, { useState } from 'react';
import { Section, ServiceCard, Reveal, Button } from '../components/Components';
import { SERVICES, CATEGORY_ICONS } from '../constants';

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', ...Array.from(new Set(SERVICES.map(s => s.category)))];

  const filteredServices = activeCategory === 'All' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeCategory);

  return (
    <div className="pt-24 min-h-screen bg-ivory">
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="font-serif text-5xl font-bold text-charcoal mb-6">Our Services</h1>
          <p className="text-lg text-stone-600">
            Meticulously curated treatments designed to enhance your natural beauty. 
            From restorative hair therapies to precision makeup artistry.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                activeCategory === cat 
                ? 'bg-charcoal text-white shadow-lg scale-105' 
                : 'bg-white text-charcoal border border-gray-200 hover:border-queenGold hover:text-queenGold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <Reveal key={service.id}>
              <ServiceCard 
                title={service.title}
                description={service.description}
                price={service.priceStart}
                icon={CATEGORY_ICONS[service.category]}
                image={service.image}
              />
            </Reveal>
          ))}
        </div>

        {/* Pricing Note */}
        <div className="mt-16 bg-white p-8 rounded-3xl text-center border border-dashed border-stone-300">
           <p className="text-stone-500 text-sm">
             * Prices may vary based on hair length, thickness, and specific product requirements. 
             A complimentary consultation is recommended for accurate quoting.
           </p>
        </div>
      </Section>
    </div>
  );
};
