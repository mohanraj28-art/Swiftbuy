'use client';

import { updateSellerProfile } from '@/app/seller/actions';
import { Building2, Landmark, MapPin, Receipt, Save } from 'lucide-react';
import { useState } from 'react';

export default function SellerProfile({ user }: { user: any }) {
  const [loading, setLoading] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="p-8 border-b border-gray-50 bg-gray-50/50">
        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-indigo-500" />
          Business Profile
        </h2>
        <p className="text-sm text-gray-500 mt-1">Manage your business information and payment details.</p>
      </div>
      
      <form action={async (formData) => {
        setLoading(true);
        try {
          await updateSellerProfile(formData);
          alert('Profile updated successfully!');
        } catch (err) {
          alert('Failed to update profile');
        } finally {
          setLoading(false);
        }
      }} className="p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Building2 className="w-4 h-4" /> Business Name
            </label>
            <input 
              name="businessName" 
              defaultValue={user.businessName} 
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. Acme Tech Solutions"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Receipt className="w-4 h-4" /> GST / VAT Number
            </label>
            <input 
              name="gstNumber" 
              defaultValue={user.gstNumber} 
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="e.g. 22AAAAA0000A1Z5"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <MapPin className="w-4 h-4" /> Business Address
          </label>
          <textarea 
            name="businessAddress" 
            defaultValue={user.businessAddress} 
            rows={3}
            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
            placeholder="Enter your full registered business address..."
            required
          />
        </div>

        <div className="pt-6 border-t border-gray-50">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
              <Landmark className="w-4 h-4" /> Bank Account / Payout Info
            </label>
            <input 
              name="bankAccount" 
              defaultValue={user.bankAccount} 
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
              placeholder="Account Number or Payout Details"
              required
            />
            <p className="text-xs text-gray-400">All earnings will be credited to this account monthly.</p>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Save className="w-5 h-5" />
          {loading ? 'Saving Changes...' : 'Save Business Details'}
        </button>
      </form>
    </div>
  );
}
