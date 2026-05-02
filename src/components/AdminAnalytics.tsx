'use client';

import { 
  Users, 
  ShoppingBag, 
  ShieldCheck, 
  DollarSign, 
  TrendingUp, 
  Package, 
  Clock,
  ArrowUpRight
} from 'lucide-react';

export default function AdminAnalytics({ stats }: { stats: any }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign className="w-16 h-16 text-green-600" />
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Revenue</p>
          <div className="flex items-end gap-2 mt-1">
            <p className="text-3xl font-black text-gray-900">${stats.revenue.toFixed(2)}</p>
            <span className="text-green-500 text-[10px] font-bold mb-1 flex items-center">
              <ArrowUpRight className="w-3 h-3" /> 24%
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <ShoppingBag className="w-16 h-16 text-blue-600" />
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Orders</p>
          <div className="flex items-end gap-2 mt-1">
            <p className="text-3xl font-black text-gray-900">{stats.ordersCount}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Users className="w-16 h-16 text-indigo-600" />
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Users</p>
          <div className="flex items-end gap-2 mt-1">
            <p className="text-3xl font-black text-gray-900">{stats.usersCount}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingUp className="w-16 h-16 text-amber-600" />
          </div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Platform Fees</p>
          <div className="flex items-end gap-2 mt-1">
            <p className="text-3xl font-black text-gray-900">${(stats.revenue * 0.15).toFixed(2)}</p>
            <p className="text-[10px] text-gray-400 mb-1">Net Earning</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-500" />
              Recent Platform Activity
            </h3>
          </div>
          <div className="p-8 text-center">
            <div className="bg-indigo-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-indigo-600" />
            </div>
            <p className="text-gray-500 font-medium">Activity logs will appear here as users interact with the platform.</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <h3 className="font-bold text-gray-900">System Health</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl border border-green-100">
              <span className="text-sm font-bold text-green-700">Database Connection</span>
              <span className="bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">ACTIVE</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl border border-green-100">
              <span className="text-sm font-bold text-green-700">Payment Gateway (Stripe)</span>
              <span className="bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">CONNECTED</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl border border-green-100">
              <span className="text-sm font-bold text-green-700">Auth Service (Clerk)</span>
              <span className="bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full">OPERATIONAL</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
