
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Checkout: React.FC = () => {
  const [success, setSuccess] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-slate-900/50 border border-slate-800 p-12 rounded-[3rem]"
        >
          <div className="w-24 h-24 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center text-5xl mx-auto mb-8">
            ✓
          </div>
          <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
          <p className="text-slate-400 mb-10 leading-relaxed">
            Your e-ticket has been sent to your email and phone number via Telegram. Please be at the departure point 30 minutes before the scheduled time.
          </p>
          <button 
            onClick={() => window.location.href = '#/'}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-2xl font-bold"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-12">Checkout</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
          <h2 className="text-xl font-bold mb-8">Passenger Details</h2>
          <form onSubmit={handlePayment} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
              <input required type="text" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Alisher Toshkentov" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
              <input required type="tel" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="+998 90 123 45 67" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
              <input required type="email" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="alisher@mail.uz" />
            </div>
            <button type="submit" className="hidden"></button>
          </form>
        </div>

        {/* Payment Methods */}
        <div className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
            <h2 className="text-xl font-bold mb-8">Select Payment Method</h2>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button className="flex flex-col items-center justify-center gap-3 p-6 border-2 border-indigo-500 rounded-2xl bg-indigo-500/10">
                <span className="font-bold text-lg">Payme</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-3 p-6 border-2 border-slate-800 rounded-2xl hover:border-slate-700">
                <span className="font-bold text-lg">Click</span>
              </button>
            </div>
            <button 
              onClick={handlePayment}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 rounded-2xl font-bold text-lg shadow-xl shadow-indigo-600/20"
            >
              Complete Payment
            </button>
          </div>
          <p className="text-xs text-slate-500 text-center px-4">
            By clicking "Complete Payment", you agree to our Terms of Service and Privacy Policy. Your payment information is encrypted and processed securely.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
