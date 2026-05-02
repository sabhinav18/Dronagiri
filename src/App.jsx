import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Schemes from './components/Schemes';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import Support from './components/Support';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      <Hero />
      <About />
      <Schemes />
      <Facilities />
      <Gallery />
      <Support />
      <Footer />
    </div>
  );
}

export default App;
