'use client';

import { updateDeliveryProfile } from '@/app/delivery/actions';
import { User, Phone, Truck, ToggleRight, Save, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export default function DeliveryProfile({ user }: { user: any }) {
  const [loading, setLoading] = useState(false);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="p-8 border-b border-gray-50 bg-gray-50/50">
        <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-indigo-500" />
          Delivery Partner Profile
        </h2>
        <p className="text-sm text-gray-500 mt-1">Manage your vehicle and availability status.</p>
      </div>
      
      <form action={async (formData) => {
        setLoading(true);
        try {
          await updateDeliveryProfile(formData);
          alert('Profile updated successfully!');
        } catch (err) {
          alert('Failed to update profile');
        } finally {
          setLoading(false);
        }
      }} className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <Phone className="w-4 h-4 text-indigo-500" /> Contact Number
            </label>
            <input 
              name="phoneNumber" 
              defaultValue={user.phoneNumber} 
              className="w-full p-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="e.g. +1 234 567 890"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
              <Truck className="w-4 h-4 text-indigo-500" /> Vehicle Details
            </label>
            <input 
              name="vehicleDetails" 
              defaultValue={user.vehicleDetails} 
              className="w-full p-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              placeholder="e.g. Toyota Corolla (ABC-123)"
              required
            />
          </div>
        </div>

        <div className="bg-indigo-50/50 p-6 rounded-2xl flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-indigo-900 flex items-center gap-2">
              <ToggleRight className="w-5 h-5" /> Availability Status
            </p>
            <p className="text-xs text-indigo-600 mt-1">Switch off to stop receiving new delivery assignments.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              name="isAvailable" 
              defaultChecked={user.isAvailable}
              className="sr-only peer" 
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Save className="w-5 h-5" />
          {loading ? 'Updating Profile...' : 'Save Profile Details'}
        </button>
      </form>
    </div>
  );
}
