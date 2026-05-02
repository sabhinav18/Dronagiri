import React from 'react';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

const Support = () => {
  return (
    <section id="support" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <span className="text-temple-red font-semibold uppercase tracking-wider text-sm">
              Get In Touch
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Support & Contact
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              We are here to assist you. Whether you have questions about sevas, accommodation, or donations, please reach out to us.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gray-100 rounded-full text-temple-red">
                  <MapPin className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Address</h4>
                  <p className="text-gray-600">Dronagiri Temple Complex, Temple Road, <br/>Uttarakhand, India - 263653</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gray-100 rounded-full text-temple-red">
                  <Phone className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Phone</h4>
                  <p className="text-gray-600">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-3 bg-gray-100 rounded-full text-temple-red">
                  <Mail className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <p className="text-gray-600">info@dronagiritemple.org</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-temple-orange to-temple-red rounded-3xl p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-6">
                <Heart className="h-8 w-8 fill-current" />
                <h3 className="text-2xl font-bold">Make a Donation</h3>
              </div>
              <p className="text-white/90 mb-8">
                Your contributions help us maintain the temple, feed the needy, and continue our spiritual activities.
              </p>
              
              <div className="space-y-4">
                <button className="w-full bg-white text-temple-red font-bold py-4 rounded-xl shadow-lg hover:bg-gray-50 transition-colors">
                  Donate Online
                </button>
                <button className="w-full bg-transparent border-2 border-white text-white font-bold py-4 rounded-xl hover:bg-white/10 transition-colors">
                  Bank Transfer Details
                </button>
              </div>
              
              <p className="mt-6 text-sm text-white/70 text-center">
                *All donations are tax-exempt under 80G.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Support;
