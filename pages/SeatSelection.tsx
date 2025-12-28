
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MOCK_ROUTES } from '../constants';

const SeatSelection: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const route = MOCK_ROUTES.find(r => r.id === id);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  if (!route) return <div className="p-10">Route not found</div>;

  const toggleSeat = (num: number) => {
    if (selectedSeats.includes(num)) {
      setSelectedSeats(selectedSeats.filter(s => s !== num));
    } else {
      setSelectedSeats([...selectedSeats, num]);
    }
  };

  const total = selectedSeats.length * route.price;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Left Side: Seat Grid */}
        <div className="flex-grow">
          <h2 className="text-3xl font-bold mb-8">Select Your Seats</h2>
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-10 flex flex-col items-center">
            <div className="w-full max-w-sm">
              <div className="w-full h-12 bg-slate-800 rounded-t-3xl mb-12 flex items-center justify-center text-xs text-slate-500 uppercase tracking-widest font-bold border-b border-slate-700">
                Front
              </div>
              
              <div className="grid grid-cols-4 gap-4">
                {Array.from({ length: route.totalSeats }).map((_, i) => {
                  const seatNum = i + 1;
                  const isTaken = seatNum % 7 === 0; // Mock taken seats
                  const isSelected = selectedSeats.includes(seatNum);
                  
                  return (
                    <button
                      key={i}
                      disabled={isTaken}
                      onClick={() => toggleSeat(seatNum)}
                      className={`
                        aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-all
                        ${isTaken ? 'bg-slate-800 text-slate-600 cursor-not-allowed opacity-30' : 
                          isSelected ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 scale-110' : 
                          'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:scale-105'}
                      `}
                    >
                      {seatNum}
                    </button>
                  );
                })}
              </div>
            </div>
            
            <div className="mt-16 flex gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-slate-800"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded bg-indigo-500"></div>
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-2 opacity-50">
                <div className="w-4 h-4 rounded bg-slate-800"></div>
                <span>Taken</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Summary */}
        <div className="w-full md:w-96">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl sticky top-32">
            <h3 className="text-xl font-bold mb-6">Booking Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-slate-400">
                <span>Route</span>
                <span className="text-white font-medium">{route.from} → {route.to}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Time</span>
                <span className="text-white font-medium">{route.departureTime}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Seats</span>
                <span className="text-white font-medium">
                  {selectedSeats.length > 0 ? selectedSeats.sort((a,b) => a-b).join(', ') : 'None'}
                </span>
              </div>
              <div className="pt-4 border-t border-slate-800 flex justify-between">
                <span className="font-bold">Total Price</span>
                <span className="text-2xl font-black text-indigo-400">{total.toLocaleString()} UZS</span>
              </div>
            </div>
            
            <button
              disabled={selectedSeats.length === 0}
              onClick={() => navigate('/checkout')}
              className={`
                w-full py-4 rounded-2xl font-bold transition-all
                ${selectedSeats.length > 0 
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xl shadow-indigo-600/20' 
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
              `}
            >
              Continue to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;
