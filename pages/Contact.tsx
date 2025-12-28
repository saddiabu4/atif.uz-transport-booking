
import React from 'react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold mb-4">Get in Touch</h1>
        <p className="text-slate-400">Our support team is here to help you 24/7</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 p-10 rounded-[2.5rem]">
          <h2 className="text-2xl font-bold mb-8">Send us a Message</h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Your Name</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
              <input type="tel" className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-400 mb-2">Subject</label>
              <select className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none">
                <option>Booking Inquiry</option>
                <option>Payment Issue</option>
                <option>Refund Request</option>
                <option>Partnership</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-400 mb-2">Message</label>
              <textarea rows={5} className="w-full bg-slate-950 border border-slate-700 rounded-2xl px-5 py-4 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"></textarea>
            </div>
            <div className="md:col-span-2">
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-5 rounded-2xl shadow-xl shadow-indigo-600/20 transition-all">
                Submit Message
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2rem]">
            <h3 className="font-bold mb-4">Contact Info</h3>
            <div className="space-y-4 text-slate-400 text-sm">
              <div className="flex items-center gap-3">
                <span>📍</span> 100015, Uzbekistan, Tashkent, Mirabad District
              </div>
              <div className="flex items-center gap-3">
                <span>📞</span> +998 71 200 12 34
              </div>
              <div className="flex items-center gap-3">
                <span>✉️</span> support@atif.uz
              </div>
            </div>
          </div>
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-[2rem]">
            <h3 className="font-bold mb-4">Business Hours</h3>
            <div className="space-y-2 text-slate-400 text-sm">
              <div className="flex justify-between">
                <span>Mon - Fri:</span> <span>09:00 - 18:00</span>
              </div>
              <div className="flex justify-between">
                <span>Sat - Sun:</span> <span>10:00 - 16:00</span>
              </div>
              <div className="pt-2 text-indigo-400 text-xs font-bold uppercase italic">
                Support via Telegram is 24/7
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
