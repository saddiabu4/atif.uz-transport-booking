
import React from 'react';
import { motion } from 'framer-motion';
import ThreeHero from '../components/ThreeHero';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center px-6">
        <div className="absolute inset-0 z-0">
          <ThreeHero />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-xl"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
              Travel Across <span className="text-indigo-500">Uzbekistan</span> with Ease
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed">
              Book premium bus and microbus tickets for intercity routes. Real-time availability, secure payments, and 24/7 support.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/search" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all shadow-xl shadow-indigo-500/30">
                Find Your Route
              </Link>
              <Link to="/about" className="backdrop-blur-md bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-4 rounded-2xl text-lg font-bold transition-all">
                How it Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-slate-900/30">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: 'Routes', value: '150+' },
            { label: 'Cities', value: '24' },
            { label: 'Happy Users', value: '10k+' },
            { label: 'Partners', value: '35' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.value}</div>
              <div className="text-slate-500 font-medium uppercase tracking-widest text-xs">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16">Why Choose ATIF.UZ?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Premium Comfort',
              desc: 'Travel in modern vehicles equipped with air conditioning, WiFi, and ergonomic seating.',
              icon: '🚌'
            },
            {
              title: 'Secure Booking',
              desc: 'Pay with local methods like Payme or Click with 100% security and instant e-tickets.',
              icon: '💳'
            },
            {
              title: 'Verified Drivers',
              desc: 'Our partners undergo strict safety checks to ensure your journey is safe and on time.',
              icon: '🛡️'
            }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/50 transition-all"
            >
              <div className="text-4xl mb-6">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
