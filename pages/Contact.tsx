import React, { useState } from 'react';
import { Section, Button, Reveal } from '../components/Components';
import { COMPANY_INFO } from '../constants';
import { Phone, MapPin, Mail, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', phone: '', service: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Logic to send email would go here
  };

  return (
    <div className="pt-24 bg-ivory min-h-screen">
      <Section>
        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Info Side */}
          <Reveal>
            <h1 className="font-serif text-5xl font-bold mb-8">Get In Touch</h1>
            <p className="text-lg text-stone-600 mb-10">
              Ready for your glow up? Call us or fill out the form to request an appointment. We recommend booking bridal services at least 2 months in advance.
            </p>

            <div className="space-y-8">
               <div className="flex items-start gap-4">
                 <div className="bg-white p-3 rounded-full shadow-md text-queenGold"><Phone /></div>
                 <div>
                   <h3 className="font-bold text-lg">Phone</h3>
                   <a href={`tel:${COMPANY_INFO.phone}`} className="text-lg text-stone-600 hover:text-neonOrchid transition-colors">{COMPANY_INFO.phone}</a>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="bg-white p-3 rounded-full shadow-md text-queenGold"><MapPin /></div>
                 <div>
                   <h3 className="font-bold text-lg">Location</h3>
                   <p className="text-stone-600 max-w-xs">{COMPANY_INFO.address}</p>
                 </div>
               </div>

               <div className="flex items-start gap-4">
                 <div className="bg-white p-3 rounded-full shadow-md text-queenGold"><Clock /></div>
                 <div>
                   <h3 className="font-bold text-lg">Working Hours</h3>
                   <p className="text-stone-600">Daily: 10:00 AM - 8:00 PM</p>
                   <p className="text-stone-500 text-sm">Tuesday: Closed</p>
                 </div>
               </div>
            </div>
          </Reveal>

          {/* Form Side */}
          <Reveal delay={0.2}>
             <div className="bg-white p-8 md:p-10 rounded-[40px] shadow-xl border border-stone-100">
               {isSubmitted ? (
                 <div className="text-center py-20">
                   <h3 className="text-2xl font-serif font-bold text-neonOrchid mb-4">Thank You!</h3>
                   <p>Your request has been received. We will contact you shortly to confirm your appointment.</p>
                 </div>
               ) : (
                 <form onSubmit={handleSubmit} className="space-y-6">
                   <div>
                     <label className="block text-sm font-bold text-charcoal mb-2 uppercase tracking-wide">Name</label>
                     <input 
                       required
                       type="text" 
                       className="w-full bg-ivory border-2 border-stone-200 rounded-xl p-4 focus:outline-none focus:border-neonOrchid focus:bg-white transition-all"
                       placeholder="Your Name"
                       onChange={(e) => setFormState({...formState, name: e.target.value})}
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-charcoal mb-2 uppercase tracking-wide">Phone Number</label>
                     <input 
                       required
                       type="tel" 
                       className="w-full bg-ivory border-2 border-stone-200 rounded-xl p-4 focus:outline-none focus:border-neonOrchid focus:bg-white transition-all"
                       placeholder="07 9000 0000"
                       onChange={(e) => setFormState({...formState, phone: e.target.value})}
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-bold text-charcoal mb-2 uppercase tracking-wide">Service of Interest</label>
                     <select 
                        className="w-full bg-ivory border-2 border-stone-200 rounded-xl p-4 focus:outline-none focus:border-neonOrchid focus:bg-white transition-all"
                        onChange={(e) => setFormState({...formState, service: e.target.value})}
                     >
                       <option>Hair Styling</option>
                       <option>Bridal Package</option>
                       <option>Makeup</option>
                       <option>Nails / Spa</option>
                       <option>Other</option>
                     </select>
                   </div>
                   <Button type="submit" fullWidth variant="primary" size="lg">Request Appointment</Button>
                 </form>
               )}
             </div>
          </Reveal>

        </div>
      </Section>
    </div>
  );
};
