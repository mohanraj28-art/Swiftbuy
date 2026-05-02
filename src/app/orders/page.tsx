import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Package, Truck, CheckCircle, Clock, RotateCcw } from 'lucide-react';
import ReturnButton from '@/components/ReturnButton';

export default async function OrdersPage() {
  const authData = await auth();
  if (!authData.userId) {
    redirect('/sign-in');
  }

  const user = await prisma.user.findUnique({
    where: { clerkId: authData.userId }
  });

  if (!user) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold text-gray-900">User not found</h1>
        <p className="mt-2 text-gray-600">Please try signing out and signing back in.</p>
      </div>
    );
  }

  const orders = await prisma.order.findMany({
    where: { customerId: user.id },
    include: {
      items: {
        include: {
          product: true
        }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-5 h-5 text-amber-500" />;
      case 'processing': return <Package className="w-5 h-5 text-blue-500" />;
      case 'shipped': return <Truck className="w-5 h-5 text-indigo-500" />;
      case 'delivered': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'return_requested': return <RotateCcw className="w-5 h-5 text-amber-600" />;
      case 'returned': return <RotateCcw className="w-5 h-5 text-red-500" />;
      default: return <Clock className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">Your Orders</h1>
        <p className="mt-2 text-lg text-gray-500">Manage and track your recent purchases.</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
          <Package className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No orders</h3>
          <p className="mt-1 text-sm text-gray-500">You haven&apos;t placed any orders yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 sm:px-8 border-b border-gray-50 bg-gray-50/50 flex flex-wrap justify-between items-center gap-4">
                <div className="flex gap-8 flex-wrap text-sm">
                  <div>
                    <p className="text-gray-500 font-medium uppercase tracking-wider text-[10px]">Order Date</p>
                    <p className="font-semibold text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 font-medium uppercase tracking-wider text-[10px]">Total Amount</p>
                    <p className="font-semibold text-gray-900">${order.totalAmount.toFixed(2)}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 font-medium uppercase tracking-wider text-[10px]">Order ID</p>
                    <p className="font-mono text-gray-400">#{order.id.slice(0, 8)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  {order.status === 'delivered' && (
                    <ReturnButton orderId={order.id} />
                  )}
                  <div className="flex items-center gap-2 px-3 py-1 bg-white rounded-full border border-gray-100 shadow-sm">
                    {getStatusIcon(order.status)}
                    <span className="text-sm font-medium capitalize text-gray-700">
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-6 sm:px-8 space-y-6">
                {order.shippingAddress && (
                  <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
                    <p className="text-gray-500 font-medium uppercase tracking-wider text-[10px] mb-1">Delivering to</p>
                    <p className="text-sm text-gray-700">{order.shippingAddress}</p>
                  </div>
                )}
                <ul className="divide-y divide-gray-100">
                  {order.items.map((item) => (
                    <li key={item.id} className="py-4 flex items-center gap-4">
                      <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100 relative">
                        {item.product.imageUrl && (
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.title}
                            className="h-full w-full object-cover object-center"
                          />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{item.product.title}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
