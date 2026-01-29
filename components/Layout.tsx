import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { NAV_LINKS, COMPANY_INFO } from '../constants';
import { Button } from './Components';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <div className="flex flex-col min-h-screen font-sans text-charcoal overflow-x-hidden">
      {/* NAVIGATION */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link to="/" className="relative z-50 group">
            <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-tighter">
              QUEEN <span className="text-queenGold">HAIR</span>
            </h1>
            <div className="h-1 w-0 bg-neonOrchid group-hover:w-full transition-all duration-300 rounded-full" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <NavLink 
                key={link.name} 
                to={link.path}
                className={({ isActive }) => 
                  `text-sm font-medium tracking-wide transition-colors hover:text-queenGold ${isActive ? 'text-neonOrchid font-semibold' : 'text-charcoal'}`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link to="/contact">
              <Button size="sm" variant="secondary">Book Now</Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden z-50 text-charcoal"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-ivory z-40 flex flex-col items-center justify-center space-y-8 transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {NAV_LINKS.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="text-2xl font-serif font-medium text-charcoal hover:text-queenGold"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
            <Button size="lg" variant="accent">Book Appointment</Button>
          </Link>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="flex-grow pt-0">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="bg-charcoal text-ivory py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Queen Hair Beauty Center</h3>
            <p className="text-gray-400 mb-6 max-w-xs">Experience the royal treatment. Luxury hair, makeup, and spa services in the heart of Amman.</p>
            <div className="flex space-x-4">
              <a href={COMPANY_INFO.social.instagram} className="hover:text-neonOrchid transition-colors"><Instagram size={24} /></a>
              <a href={COMPANY_INFO.social.facebook} className="hover:text-neonOrchid transition-colors"><Facebook size={24} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg font-bold text-queenGold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_LINKS.slice(0, 5).map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-white transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-queenGold mb-4">Visit Us</h4>
            <div className="flex items-start space-x-3 mb-4 text-gray-400">
              <MapPin className="shrink-0 mt-1" size={18} />
              <span>{COMPANY_INFO.address}</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <Phone size={18} />
              <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-white">{COMPANY_INFO.phone}</a>
            </div>
            <p className="mt-4 text-sm text-gray-500">Manager: {COMPANY_INFO.manager}</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Queen Hair Beauty Center. All rights reserved.
        </div>
      </footer>

      {/* Floating Action Button (Mobile) */}
      <Link to="/contact" className="md:hidden fixed bottom-6 right-6 z-40 shadow-2xl animate-bounce">
         <div className="bg-gradient-to-r from-royalBlush to-neonOrchid text-white p-4 rounded-full shadow-[0_0_15px_rgba(80,46,108,0.5)]">
            <Phone size={24} fill="currentColor" />
         </div>
      </Link>
    </div>
  );
};
