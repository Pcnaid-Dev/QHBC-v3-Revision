import React from 'react';
import { Link } from 'react-router-dom';
import { Section, Reveal, Button, ServiceCard, BeforeAfter } from '../components/Components';
import { SERVICES, TESTIMONIALS, CATEGORY_ICONS, COMPANY_INFO, OFFERS } from '../constants';
import { Star, CheckCircle2 } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <>
      {/* HERO SECTION */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ivory">
        {/* Animated Background Mesh */}
        <div className="absolute inset-0 opacity-40">
           <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-royalBlush rounded-full blur-[120px] animate-float opacity-60" />
           <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-queenGold/30 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
           <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-lavenderGlow/40 rounded-full blur-[80px] animate-float" style={{ animationDelay: '4s' }} />
        </div>

        <div className="relative z-10 text-center max-w-4xl px-6">
          <Reveal>
            <span className="inline-block px-4 py-1 mb-6 border border-queenGold/50 rounded-full text-queenGold text-sm font-bold tracking-[0.2em] uppercase bg-white/50 backdrop-blur-sm">
              The Queen Treatment
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-charcoal leading-[1.1] mb-6">
              Reveal Your <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-royalBlush via-neonOrchid to-royalBlush animate-gradient bg-[length:200%_auto]">Inner Queen</span>
            </h1>
            <p className="text-lg md:text-xl text-stone-600 mb-10 max-w-2xl mx-auto font-light">
              Experience Amman's premier luxury salon. From bridal artistry to rejuvenating spa treatments, we craft your perfect glow.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact"><Button size="lg" variant="accent">Book Your Glow-Up</Button></Link>
              <Link to="/services"><Button size="lg" variant="outline">View Services</Button></Link>
            </div>

            <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm font-medium text-stone-500">
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-queenGold" /> Bridal Specialists</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-queenGold" /> Premium Products</span>
              <span className="flex items-center gap-2"><CheckCircle2 size={16} className="text-queenGold" /> Luxury Ambience</span>
            </div>
          </Reveal>
        </div>
      </div>

      {/* SIGNATURE SERVICES */}
      <Section className="bg-white rounded-t-[60px] -mt-20 relative z-20 shadow-[0_-10px_40px_rgba(0,0,0,0.02)]">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold mb-4">Signature Services</h2>
          <div className="h-1 w-20 bg-queenGold mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.slice(0, 3).map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.1}>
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
        <div className="text-center mt-12">
          <Link to="/services"><Button variant="secondary">View All Treatments</Button></Link>
        </div>
      </Section>

      {/* EXPERIENCE SECTION */}
      <Section className="bg-ivory relative overflow-hidden">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative">
              <div className="absolute inset-0 bg-queenGold/20 rounded-t-full rounded-b-[200px] rotate-3 transform translate-x-4 translate-y-4" />
              <img 
                src="https://picsum.photos/id/64/800/1000" 
                alt="Salon Interior" 
                className="relative rounded-t-full rounded-b-[200px] shadow-2xl w-full h-auto object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl max-w-[200px] hidden md:block">
                <p className="font-serif text-4xl font-bold text-neonOrchid">10+</p>
                <p className="text-xs text-stone-500 uppercase tracking-wide mt-1">Years of Excellence</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-charcoal">
              The <span className="text-queenGold italic">Queen</span> Standard
            </h2>
            <p className="text-lg text-stone-600 mb-6 leading-relaxed">
              At Queen Hair Beauty Center, we believe luxury is in the details. From the moment you step through our arches, you are the focus.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                "Expert stylists trained in the latest global trends",
                "Hygienic, private, and relaxing environment",
                "Premium imported products for hair and skin",
                "Warm, welcoming staff led by Haneen Sabah"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 bg-royalBlush/20 p-1 rounded-full text-royalBlush">
                     <CheckCircle2 size={16} />
                  </div>
                  <span className="text-charcoal font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <Link to="/about"><Button variant="primary">Our Story</Button></Link>
          </Reveal>
        </div>
      </Section>

      {/* BRIDAL SPOTLIGHT */}
      <Section className="bg-charcoal text-ivory">
        <div className="flex flex-col md:flex-row items-center justify-between mb-12">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-2 text-white">Bridal Perfection</h2>
            <p className="text-gray-400">Your big day deserves nothing less than perfection.</p>
          </div>
          <div className="mt-6 md:mt-0">
             <Link to="/bridal"><Button variant="secondary">Explore Bridal Packages</Button></Link>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
           {[1027, 331, 832, 453].map((id, index) => (
             <Reveal key={id} delay={index * 0.1}>
               <div className="group relative overflow-hidden rounded-2xl aspect-[3/4]">
                 <img src={`https://picsum.photos/id/${id}/400/600`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-4">
                    <p className="text-white font-serif italic text-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">Real Bride</p>
                 </div>
               </div>
             </Reveal>
           ))}
        </div>
      </Section>

      {/* BEFORE / AFTER */}
      <Section>
        <div className="text-center mb-12">
           <h2 className="font-serif text-4xl font-bold mb-4">Transformations</h2>
           <p className="text-stone-500">Slide to see the magic.</p>
        </div>
        <Reveal>
          <BeforeAfter 
            before="https://picsum.photos/id/1011/800/800?grayscale" 
            after="https://picsum.photos/id/1027/800/800" 
            label="Bridal Makeup"
          />
        </Reveal>
      </Section>

      {/* OFFERS */}
      <Section className="bg-stone-100">
        <h2 className="font-serif text-4xl font-bold text-center mb-12">Current Promotions</h2>
        <div className="grid md:grid-cols-3 gap-8">
           {OFFERS.map((offer, i) => (
             <Reveal key={offer.id} delay={i * 0.1}>
               <div className={`bg-white p-8 rounded-2xl shadow-sm border transition-all hover:shadow-xl hover:-translate-y-1 ${offer.isHot ? 'border-neonOrchid/50 shadow-neonOrchid/10' : 'border-transparent'}`}>
                  {offer.isHot && <span className="bg-neonOrchid text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">Hot Deal</span>}
                  <h3 className="font-serif text-2xl font-bold mb-2">{offer.title}</h3>
                  <p className="text-gray-600 mb-6">{offer.description}</p>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-bold text-charcoal">{offer.price}</span>
                    {offer.originalPrice && <span className="text-lg text-gray-400 line-through decoration-red-400">{offer.originalPrice}</span>}
                  </div>
                  <Link to="/contact"><Button variant={offer.isHot ? 'accent' : 'outline'} fullWidth>Claim Offer</Button></Link>
               </div>
             </Reveal>
           ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section className="bg-ivory text-center">
         <h2 className="font-serif text-4xl font-bold mb-16">Words from our Queens</h2>
         <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 md:justify-center px-4 scrollbar-hide">
           {TESTIMONIALS.map((t) => (
             <div key={t.id} className="snap-center shrink-0 w-80 md:w-96 bg-white p-8 rounded-3xl shadow-sm border border-stone-100 flex flex-col items-center">
                <div className="flex gap-1 text-queenGold mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-stone-600 italic mb-6">"{t.comment}"</p>
                <div className="mt-auto">
                   <p className="font-bold font-serif">{t.name}</p>
                   <p className="text-xs text-stone-400 uppercase">{t.role}</p>
                </div>
             </div>
           ))}
         </div>
      </Section>

      {/* LOCATION STRIP */}
      <div className="bg-charcoal text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
           <div className="text-center md:text-left">
              <h3 className="font-serif text-2xl font-bold mb-2">Visit Us Today</h3>
              <p className="text-gray-400">{COMPANY_INFO.address}</p>
              <p className="text-queenGold text-lg font-bold mt-2">{COMPANY_INFO.phone}</p>
           </div>
           <div className="w-full md:w-1/3 h-48 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
             <iframe 
               src={COMPANY_INFO.mapEmbedUrl} 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               loading="lazy"
               title="Map"
             ></iframe>
           </div>
        </div>
      </div>
    </>
  );
};
