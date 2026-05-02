import React from 'react';
import { Sparkles, Calendar, User, Heart } from 'lucide-react';

const Schemes = () => {
  const schemes = [
    {
      icon: <Sparkles className="h-8 w-8 text-temple-orange" />,
      title: "Nitya Puja Seva",
      price: "₹1,001",
      description: "Daily rituals performed in your name for peace and prosperity.",
    },
    {
      icon: <Calendar className="h-8 w-8 text-temple-orange" />,
      title: "Anna Daanam",
      price: "₹5,001",
      description: "Providing food for devotees. The highest form of charity.",
    },
    {
      icon: <User className="h-8 w-8 text-temple-orange" />,
      title: "Visesha Puja",
      price: "₹2,501",
      description: "Special puja performed on auspicious days like Purnima.",
    },
    {
      icon: <Heart className="h-8 w-8 text-temple-orange" />,
      title: "Go Seva",
      price: "₹1,116",
      description: "Care and feeding of cows in the temple Goshala.",
    }
  ];

  return (
    <section id="schemes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-temple-red font-semibold uppercase tracking-wider text-sm">
            Offerings
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
            Sacred Sevas & Schemes
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Participate in the divine activities of the temple. Choose a seva that resonates with your devotion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {schemes.map((scheme, index) => (
            <div 
              key={index}
              className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center group"
            >
              <div className="p-4 bg-orange-50 rounded-full mb-6 group-hover:bg-orange-100 transition-colors">
                {scheme.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{scheme.title}</h3>
              <p className="text-2xl font-bold text-temple-red mb-4">{scheme.price}</p>
              <p className="text-gray-600 mb-6">{scheme.description}</p>
              <button className="mt-auto w-full py-2 px-4 border-2 border-temple-orange text-temple-orange font-semibold rounded-lg hover:bg-temple-orange hover:text-white transition-colors">
                Book Seva
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schemes;
