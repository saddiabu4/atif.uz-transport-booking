
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CITIES, MOCK_ROUTES } from '../constants';
import { useNavigate } from 'react-router-dom';

const Search: React.FC = () => {
  const navigate = useNavigate();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [results, setResults] = useState(MOCK_ROUTES);

  const handleSearch = () => {
    const filtered = MOCK_ROUTES.filter(r => 
      (from === '' || r.from === from) && 
      (to === '' || r.to === to)
    );
    setResults(filtered);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Search Routes</h1>
      
      {/* Search Form */}
      <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl mb-12 grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">From</label>
          <select 
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          >
            <option value="">Select city</option>
            {CITIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">To</label>
          <select 
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={to}
            onChange={(e) => setTo(e.target.value)}
          >
            <option value="">Select city</option>
            {CITIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-2">Date</label>
          <input 
            type="date" 
            className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <button 
          onClick={handleSearch}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-all"
        >
          Search
        </button>
      </div>

      {/* Results */}
      <div className="space-y-6">
        {results.length > 0 ? (
          results.map((route) => (
            <motion.div 
              key={route.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-900/50 border border-slate-800 p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 hover:border-slate-700 transition-colors"
            >
              <div className="flex-grow flex flex-col md:flex-row items-center gap-10 md:gap-20">
                <div className="text-center md:text-left">
                  <div className="text-2xl font-bold">{route.departureTime}</div>
                  <div className="text-slate-400 text-sm">{route.from}</div>
                </div>
                <div className="hidden md:flex flex-col items-center flex-grow max-w-[100px]">
                  <div className="text-xs text-slate-500 mb-1">{route.vehicleType}</div>
                  <div className="h-px w-full bg-slate-700 relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50"></div>
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <div className="text-2xl font-bold">{route.arrivalTime}</div>
                  <div className="text-slate-400 text-sm">{route.to}</div>
                </div>
              </div>

              <div className="flex flex-col items-center md:items-end gap-4 min-w-[200px]">
                <div className="text-3xl font-black text-white">{route.price.toLocaleString()} UZS</div>
                <div className="text-slate-400 text-xs">{route.operator} • {route.availableSeats} seats left</div>
                <button 
                  onClick={() => navigate(`/seats/${route.id}`)}
                  className="w-full bg-white text-black hover:bg-slate-200 px-6 py-3 rounded-xl font-bold transition-all"
                >
                  Select Seats
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-slate-900/20 rounded-3xl border border-dashed border-slate-800">
            <p className="text-slate-500 text-lg">No routes found for the selected criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
