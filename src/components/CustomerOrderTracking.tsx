'use client';

import { cancelOrder } from '@/app/customer/actions';
import { Package, Truck, CheckCircle2, Clock, MapPin, XCircle, RefreshCcw } from 'lucide-react';
import { useState } from 'react';

export default function CustomerOrderTracking({ orders }: { orders: any[] }) {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleCancel = async (orderId: string) => {
    if (!confirm('Are you sure you want to cancel this order?')) return;
    setLoadingId(orderId);
    try {
      await cancelOrder(orderId);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Failed to cancel order');
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {orders.map((order) => {
        const steps = [
          { id: 'pending', label: 'Ordered', icon: Clock },
          { id: 'processing', label: 'Processing', icon: RefreshCcw },
          { id: 'shipped', label: 'Shipped', icon: Package },
          { id: 'out_for_delivery', label: 'Out for Delivery', icon: Truck },
          { id: 'delivered', label: 'Delivered', icon: CheckCircle2 }
        ];

        const currentStepIndex = steps.findIndex(s => s.id === order.status);

        return (
          <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 bg-gray-50/50 border-b border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Order Reference</p>
                <h3 className="text-lg font-black text-gray-900">#{order.id.slice(0, 8)}</h3>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Paid</p>
                <p className="text-xl font-black text-indigo-600">${order.totalAmount.toFixed(2)}</p>
              </div>
            </div>

            <div className="p-8">
              {/* Progress Stepper */}
              {order.status !== 'cancelled' ? (
                <div className="relative flex justify-between mb-12 max-w-2xl mx-auto">
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 -z-0"></div>
                  <div 
                    className="absolute top-1/2 left-0 h-0.5 bg-indigo-500 -translate-y-1/2 transition-all duration-1000 -z-0"
                    style={{ width: `${(currentStepIndex / (steps.length - 1)) * 100}%` }}
                  ></div>
                  
                  {steps.map((step, idx) => {
                    const isActive = idx <= currentStepIndex;
                    const Icon = step.icon;
                    return (
                      <div key={step.id} className="relative z-10 flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-2 
                          ${isActive ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200' : 'bg-white border-gray-200 text-gray-300'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`text-[10px] font-black mt-3 uppercase tracking-tighter transition-colors
                          ${isActive ? 'text-indigo-600' : 'text-gray-400'}`}>
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex items-center gap-3 bg-red-50 p-6 rounded-2xl border border-red-100 mb-8">
                  <XCircle className="w-8 h-8 text-red-500" />
                  <div>
                    <h4 className="text-lg font-black text-red-700">Order Cancelled</h4>
                    <p className="text-sm text-red-500">This order was cancelled and a refund has been initiated.</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="bg-gray-50 p-3 rounded-2xl h-fit">
                      <MapPin className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Shipping To</p>
                      <p className="text-sm font-semibold text-gray-700 mt-1">{order.shippingAddress || 'Standard Shipping'}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Order Items</p>
                  <div className="space-y-3">
                    {order.items.map((item: any) => (
                      <div key={item.id} className="flex items-center gap-3 bg-gray-50/50 p-2 rounded-xl border border-gray-100">
                        <img src={item.product.imageUrl} className="w-10 h-10 rounded-lg object-cover" />
                        <div className="flex-grow">
                          <p className="text-xs font-bold text-gray-900">{item.product.title}</p>
                          <p className="text-[10px] text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <p className="text-xs font-bold text-indigo-600">${item.price}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {order.status === 'pending' && (
                <div className="mt-8 pt-8 border-t border-gray-50">
                  <button 
                    onClick={() => handleCancel(order.id)}
                    disabled={loadingId === order.id}
                    className="flex items-center gap-2 text-red-400 hover:text-red-600 text-xs font-bold transition-all disabled:opacity-50"
                  >
                    <XCircle className="w-4 h-4" /> Cancel This Order
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
