'use client';

import { MapPin, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function LocationSelector() {
  const [location, setLocation] = useState('Select Location');

  const handleSetLocation = () => {
    const newLoc = prompt('Enter your city or pincode:', 'New York, 10001');
    if (newLoc) setLocation(newLoc);
  };

  return (
    <button 
      onClick={handleSetLocation}
      className="hidden md:flex flex-col items-start px-3 py-1 hover:ring-1 hover:ring-gray-600 rounded-sm transition-all group"
    >
      <span className="text-[10px] text-gray-400 font-medium">Deliver to</span>
      <div className="flex items-center gap-1">
        <MapPin className="w-3 h-3 text-indigo-400" />
        <span className="text-sm font-bold text-white truncate max-w-[120px]">{location}</span>
        <ChevronDown className="w-3 h-3 text-gray-500 group-hover:text-white transition-colors" />
      </div>
    </button>
  );
}
