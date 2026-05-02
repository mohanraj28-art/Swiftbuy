'use client';

import { updateDeliveryStatus } from '@/app/delivery/actions';
import { Package, MapPin, Phone, CheckCircle2, Truck, AlertCircle, Navigation } from 'lucide-react';
import { useState } from 'react';

export default function DeliveryOrderList({ orders }: { orders: any[] }) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleStatus = async (orderId: string, status: string) => {
    setLoadingId(orderId);
    try {
      await updateDeliveryStatus(orderId, status);
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setLoadingId(null);
    }
  };

  if (orders.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-12 text-center border border-gray-100 shadow-sm animate-in fade-in duration-500">
        <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Truck className="w-10 h-10 text-indigo-600" />
        </div>
        <h3 className="text-xl font-bold text-gray-900">No Orders Assigned</h3>
        <p className="text-gray-500 mt-2 max-w-xs mx-auto">You don't have any pending deliveries at the moment. Take a break!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      {orders.map((order) => (
        <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group">
          <div className="p-6 border-b border-gray-50 flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-black bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full uppercase tracking-widest">
                Priority Delivery
              </span>
              <h3 className="text-lg font-black text-gray-900">Order #{order.id.slice(0, 8)}</h3>
              <p className="text-xs text-gray-400">Assigned on {new Date(order.updatedAt).toLocaleString()}</p>
            </div>
            <div className="text-right">
              <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize 
                ${order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                  order.status === 'shipped' ? 'bg-blue-100 text-blue-700' : 
                  'bg-amber-100 text-amber-700'}`}>
                {order.status.replace('_', ' ')}
              </span>
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-gray-50 p-3 rounded-2xl h-fit">
                  <MapPin className="w-5 h-5 text-indigo-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Customer Address</p>
                  <p className="text-sm font-semibold text-gray-700 mt-1">{order.shippingAddress || 'No address provided'}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-gray-50 p-3 rounded-2xl h-fit">
                  <Phone className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Contact Information</p>
                  <p className="text-sm font-semibold text-gray-700 mt-1">{order.customer.email}</p>
                  <p className="text-xs text-gray-400">Name: {order.customer.name || 'SwiftBuy Customer'}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50/50 p-6 rounded-2xl space-y-4">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Update Progress</p>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => handleStatus(order.id, 'picked_up')}
                  disabled={loadingId === order.id || order.status === 'picked_up'}
                  className="flex items-center justify-center gap-2 bg-white border border-gray-200 p-3 rounded-xl text-xs font-bold hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50"
                >
                  <Package className="w-4 h-4" /> Picked Up
                </button>
                <button 
                  onClick={() => handleStatus(order.id, 'out_for_delivery')}
                  disabled={loadingId === order.id || order.status === 'out_for_delivery'}
                  className="flex items-center justify-center gap-2 bg-white border border-gray-200 p-3 rounded-xl text-xs font-bold hover:border-blue-500 hover:text-blue-600 transition-all disabled:opacity-50"
                >
                  <Truck className="w-4 h-4" /> Out for Delivery
                </button>
                <button 
                  onClick={() => handleStatus(order.id, 'delivered')}
                  disabled={loadingId === order.id || order.status === 'delivered'}
                  className="flex items-center justify-center gap-2 bg-green-50 border border-green-100 p-3 rounded-xl text-xs font-bold text-green-700 hover:bg-green-100 transition-all disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" /> Delivered
                </button>
                <button 
                  onClick={() => handleStatus(order.id, 'delivery_failed')}
                  disabled={loadingId === order.id || order.status === 'delivery_failed'}
                  className="flex items-center justify-center gap-2 bg-red-50 border border-red-100 p-3 rounded-xl text-xs font-bold text-red-700 hover:bg-red-100 transition-all disabled:opacity-50"
                >
                  <AlertCircle className="w-4 h-4" /> Failed
                </button>
              </div>
              <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white p-3 rounded-xl text-xs font-black shadow-lg shadow-indigo-100">
                <Navigation className="w-4 h-4" /> Open Maps Navigation
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
