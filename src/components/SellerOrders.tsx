'use client';

import { updateOrderStatus } from '@/app/seller/actions';
import { Package, Truck, CheckCircle, Clock, MapPin, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function SellerOrders({ orders, sellerId }: { orders: any[], sellerId: string }) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleStatusUpdate = async (orderId: string, newStatus: string) => {
    setLoadingId(orderId);
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-2xl font-bold text-gray-900">Incoming Orders</h2>
      
      {orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
          <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Package className="w-8 h-8 text-gray-300" />
          </div>
          <p className="text-gray-500 font-medium">No orders found for your products yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map((order) => {
            const sellerItems = order.items.filter((item: any) => item.product.sellerId === sellerId);
            const totalForSeller = sellerItems.reduce((acc: number, item: any) => acc + (item.price * item.quantity), 0);

            return (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row">
                <div className="p-6 md:w-2/3 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order ID</p>
                      <h3 className="font-mono text-gray-900">#{order.id.slice(0, 8)}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Date</p>
                      <p className="text-sm font-semibold text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {sellerItems.map((item: any) => (
                      <div key={item.id} className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl">
                        <img src={item.product.imageUrl} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-grow">
                          <p className="text-sm font-bold text-gray-900">{item.product.title}</p>
                          <p className="text-xs text-gray-500">Qty: {item.quantity} x ${item.price}</p>
                        </div>
                        <p className="text-sm font-bold text-indigo-600">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-indigo-50/50 p-4 rounded-xl space-y-2">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                      <MapPin className="w-3 h-3" /> Shipping Address
                    </div>
                    <p className="text-sm text-gray-700">{order.shippingAddress || 'No address provided'}</p>
                  </div>
                </div>

                <div className="p-6 md:w-1/3 bg-gray-50/50 border-t md:border-t-0 md:border-l border-gray-100 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order Status</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize 
                          ${order.status === 'delivered' ? 'bg-green-100 text-green-700' : 
                            order.status === 'processing' ? 'bg-blue-100 text-blue-700' : 
                            'bg-amber-100 text-amber-700'}`}>
                          {order.status}
                        </span>
                      </div>
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Update Status</p>
                      <div className="grid grid-cols-1 gap-2 mt-2">
                        <button 
                          onClick={() => handleStatusUpdate(order.id, 'processing')}
                          disabled={loadingId === order.id || order.status === 'processing'}
                          className="text-xs font-bold bg-white border border-gray-200 p-2 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-all disabled:opacity-50"
                        >
                          Processing
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(order.id, 'shipped')}
                          disabled={loadingId === order.id || order.status === 'shipped'}
                          className="text-xs font-bold bg-white border border-gray-200 p-2 rounded-lg hover:border-indigo-500 hover:text-indigo-600 transition-all disabled:opacity-50"
                        >
                          Shipped
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(order.id, 'delivered')}
                          disabled={loadingId === order.id || order.status === 'delivered'}
                          className="text-xs font-bold bg-white border border-gray-200 p-2 rounded-lg hover:border-green-500 hover:text-green-600 transition-all disabled:opacity-50"
                        >
                          Delivered
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 mt-4">
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Seller Earning</p>
                    <p className="text-2xl font-black text-gray-900">${totalForSeller.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
