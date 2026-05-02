'use client';

import { BarChart3, TrendingUp, DollarSign, Package, AlertTriangle, ArrowUpRight } from 'lucide-react';

export default function SellerAnalytics({ stats, lowStockProducts }: { stats: any, lowStockProducts: any[] }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <DollarSign className="w-16 h-16 text-indigo-600" />
          </div>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Revenue</p>
          <div className="flex items-end gap-2 mt-2">
            <p className="text-3xl font-black text-gray-900">${stats.revenue.toFixed(2)}</p>
            <span className="text-green-500 text-xs font-bold flex items-center gap-0.5 mb-1">
              <ArrowUpRight className="w-3 h-3" /> +12%
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Package className="w-16 h-16 text-blue-600" />
          </div>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Orders Fulfilled</p>
          <div className="flex items-end gap-2 mt-2">
            <p className="text-3xl font-black text-gray-900">{stats.ordersCount}</p>
            <span className="text-blue-500 text-xs font-bold flex items-center gap-0.5 mb-1">
              Live
            </span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <TrendingUp className="w-16 h-16 text-green-600" />
          </div>
          <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Profit (Est.)</p>
          <div className="flex items-end gap-2 mt-2">
            <p className="text-3xl font-black text-gray-900">${(stats.revenue * 0.85).toFixed(2)}</p>
            <p className="text-[10px] text-gray-400 mb-1">After 15% fee</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Low Stock Alerts */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              Inventory Alerts
            </h3>
            <span className="bg-amber-100 text-amber-700 text-[10px] font-black px-2 py-1 rounded-full uppercase">
              {lowStockProducts.length} Items
            </span>
          </div>
          <div className="p-6">
            {lowStockProducts.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-8 italic">All stock levels are healthy.</p>
            ) : (
              <div className="space-y-4">
                {lowStockProducts.map(product => (
                  <div key={product.id} className="flex items-center justify-between p-3 bg-red-50/50 rounded-xl border border-red-100">
                    <div className="flex items-center gap-3">
                      <img src={product.imageUrl} className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="text-sm font-bold text-gray-900">{product.title}</p>
                        <p className="text-xs text-red-600">Only {product.stock} left!</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-400 uppercase">Threshold</p>
                      <p className="text-xs font-bold text-gray-700">{product.lowStockThreshold}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Top Products Placeholder */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-50 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-gray-900">Performance Insights</h3>
          </div>
          <div className="p-12 text-center">
            <p className="text-gray-400 text-sm italic">Advanced analytics will be available as your sales grow.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
