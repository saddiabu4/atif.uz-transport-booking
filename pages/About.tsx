
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-5xl font-extrabold mb-6">Revolutionizing Travel</h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          ATIF.UZ was born with a simple mission: to make intercity travel in Uzbekistan seamless, digital, and comfortable for everyone.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-6">The Journey So Far</h2>
          <p className="text-slate-400 leading-relaxed mb-6">
            Founded in 2024, ATIF.UZ started as a small tech project to help travelers navigate the complex world of bus schedules in Central Asia. Today, we're building a network that connects every major city in the Republic.
          </p>
          <ul className="space-y-4 text-slate-300">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              24/7 Digital Booking Support
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              GPS tracking for all partner vehicles
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
              Transparent pricing with no hidden fees
            </li>
          </ul>
        </div>
        <div className="relative group">
          <div className="absolute -inset-4 bg-indigo-500/20 rounded-3xl blur-2xl group-hover:bg-indigo-500/30 transition-all"></div>
          <img src="https://picsum.photos/seed/travel/800/600" alt="About" className="relative rounded-3xl w-full object-cover shadow-2xl" />
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-12 rounded-[3rem]">
        <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: 'Safety First', icon: '🛡️' },
            { title: 'Customer Obsession', icon: '❤️' },
            { title: 'Innovation', icon: '🚀' },
          ].map((val, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl mb-4">{val.icon}</div>
              <h3 className="font-bold text-lg">{val.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
