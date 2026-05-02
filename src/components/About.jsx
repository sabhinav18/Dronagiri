import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-1 bg-temple-orange/10 rounded-full">
              <span className="text-temple-red font-semibold uppercase tracking-wider text-sm">
                About The Temple
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              A Sacred Journey Through Time and Devotion
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nestled in the serene hills, Dronagiri Temple stands as a testament to centuries of spiritual heritage. Legend has it that this sacred site has been a place of worship for millennia, drawing pilgrims from all corners of the world seeking blessings and peace.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              The architecture reflects the ancient Dravidian style, with intricate carvings that tell stories of the divine. It is not just a place of worship, but a center for cultural and spiritual awakening.
            </p>
            <div className="pt-4">
              <button className="text-temple-red font-semibold hover:text-temple-orange transition-colors flex items-center group">
                Read Full History 
                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute -inset-4 bg-temple-gold/20 rounded-2xl transform rotate-3"></div>
            <img 
              src="https://images.unsplash.com/photo-1623945202875-d227d096538b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Temple Architecture" 
              className="relative rounded-2xl shadow-xl w-full h-[500px] object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs hidden lg:block">
              <p className="text-4xl font-bold text-temple-orange mb-1">500+</p>
              <p className="text-gray-600 font-medium">Years of History</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
