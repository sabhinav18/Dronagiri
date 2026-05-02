import React from 'react';

const Gallery = () => {
  const images = [
    "",
    "https://images.unsplash.com/photo-1625895197185-ef50130d1d52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1582510003544-bea4e89f2579?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "",
    "https://images.unsplash.com/photo-1566802116164-106d20389c93?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1516205651411-a23336a5af26?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  ];

  return (
    <section id="gallery" className="py-20 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-temple-gold font-semibold uppercase tracking-wider text-sm">
            Darshan
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold">
            Photo Gallery
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Glimpses of the divine atmosphere, festivals, and the architectural marvel of Dronagiri Temple.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div 
              key={index} 
              className="relative group overflow-hidden rounded-xl aspect-[4/3]"
            >
              <img 
                src={img} 
                alt={`Temple Gallery ${index + 1}`} 
                className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button className="px-6 py-2 border border-white rounded-full text-white hover:bg-white hover:text-black transition-colors">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
