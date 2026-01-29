import React from 'react';
import { Link } from 'react-router-dom';
import { Section, Reveal, Button } from '../components/Components';
import { CheckCircle2, Heart } from 'lucide-react';

export const Bridal: React.FC = () => {
  return (
    <div className="pt-20 bg-ivory">
      {/* Bridal Hero */}
      <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img src="https://picsum.photos/id/331/1600/900" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-6">
           <h1 className="font-serif text-6xl md:text-8xl font-bold mb-4">The Bride</h1>
           <p className="text-xl md:text-2xl font-light tracking-widest uppercase">Timeless . Radiant . You</p>
        </div>
      </div>

      <Section>
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
             <h2 className="font-serif text-4xl font-bold mb-6 text-charcoal">Your Fairytale Begins Here</h2>
             <p className="text-lg text-stone-600 mb-6">
               We understand that your wedding day is one of the most important days of your life. 
               Our dedicated bridal suite offers a private sanctuary where you and your party can relax while our experts craft your dream look.
             </p>
             <div className="space-y-4">
               <h3 className="font-bold text-queenGold uppercase tracking-wide">Included in all packages:</h3>
               <ul className="grid grid-cols-1 gap-3">
                 {['Pre-wedding Consultation', 'Premium Skin Prep', 'Long-lasting Setting Techniques', 'Veil & Accessory Setting', 'Dressing Assistance'].map(feat => (
                   <li key={feat} className="flex items-center gap-3">
                     <Heart size={16} className="text-royalBlush fill-royalBlush" />
                     <span className="text-stone-700">{feat}</span>
                   </li>
                 ))}
               </ul>
             </div>
          </Reveal>
          <Reveal delay={0.2}>
             <div className="bg-white p-8 md:p-12 rounded-[50px] shadow-2xl border border-stone-100 text-center">
                <span className="bg-neonOrchid text-white px-4 py-1 rounded-full text-xs font-bold uppercase mb-4 inline-block">Most Popular</span>
                <h3 className="font-serif text-3xl font-bold mb-2">The Royal Bride</h3>
                <div className="text-queenGold text-4xl font-bold mb-6">250 JOD</div>
                <div className="text-left space-y-3 mb-8 text-stone-600 text-sm">
                   <p>• Full Bridal Makeup (Lashes included)</p>
                   <p>• Creative Bridal Hair Styling</p>
                   <p>• Gel Manicure & Pedicure</p>
                   <p>• HydraFacial (1 week prior)</p>
                   <p>• Body Glow Application</p>
                </div>
                <Link to="/contact">
                  <Button fullWidth variant="primary">Book Consultation</Button>
                </Link>
             </div>
          </Reveal>
        </div>
      </Section>
    </div>
  );
};
