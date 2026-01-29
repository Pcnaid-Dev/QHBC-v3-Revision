import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Bridal } from './pages/Bridal';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';

// Minimal placeholders for About/Offers to keep code within limit, 
// using generic Section components if full files not created above.
const About = () => (
  <div className="pt-24 min-h-screen bg-ivory p-8 max-w-4xl mx-auto">
    <h1 className="font-serif text-5xl font-bold mb-6">Our Story</h1>
    <p className="text-lg leading-relaxed mb-4">Queen Hair Beauty Center was founded by Haneen Sabah (Umm Sanad) with a singular vision: to create a sanctuary where every woman feels like royalty.</p>
    <p className="text-lg leading-relaxed">Located in the heart of Umm Nuwarah, our center has become a beacon of luxury, hygiene, and artistic excellence.</p>
  </div>
);

const Offers = () => (
   <div className="pt-24 min-h-screen bg-ivory p-8 max-w-4xl mx-auto">
      <h1 className="font-serif text-5xl font-bold mb-6">Special Offers</h1>
      <p>Please check our Home page for the latest seasonal promotions.</p>
   </div>
);

function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/bridal" element={<Bridal />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
