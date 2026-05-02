import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { 
  Truck, 
  Package, 
  History, 
  UserCircle,
  LayoutDashboard,
  Wallet
} from 'lucide-react';
import Link from 'next/link';
import DeliveryOrderList from '@/components/DeliveryOrderList';
import DeliveryProfile from '@/components/DeliveryProfile';

export default async function DeliveryDashboard({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab = 'orders' } = await searchParams;
  const authData = await auth();
  
  if (!authData.userId) return null;

  const user = await prisma.user.findUnique({
    where: { clerkId: authData.userId }
  });

  if (!user || user.role !== 'delivery') return null;

  // Fetch assigned orders
  const assignedOrders = await prisma.order.findMany({
    where: { 
      deliveryBoyId: user.id,
      status: { notIn: ['delivered', 'returned'] }
    },
    include: { customer: true, items: { include: { product: true } } },
    orderBy: { updatedAt: 'desc' }
  });

  // Fetch delivery history
  const history = await prisma.order.findMany({
    where: { 
      deliveryBoyId: user.id,
      status: { in: ['delivered', 'returned'] }
    },
    orderBy: { updatedAt: 'desc' }
  });

  const tabClass = (active: boolean) => 
    `flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-all ${
      active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-gray-500 hover:bg-gray-100'
    }`;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-gray-900 flex items-center gap-3">
            <Truck className="w-10 h-10 text-indigo-600" />
            Delivery Hub
          </h1>
          <p className="text-gray-500 font-medium mt-1">Manage your active deliveries and track your performance.</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-gray-100 pb-6">
        <Link href="/delivery?tab=orders" className={tabClass(tab === 'orders')}>
          <Package className="w-4 h-4" /> Active Orders
        </Link>
        <Link href="/delivery?tab=history" className={tabClass(tab === 'history')}>
          <History className="w-4 h-4" /> History
        </Link>
        <Link href="/delivery?tab=profile" className={tabClass(tab === 'profile')}>
          <UserCircle className="w-4 h-4" /> Profile & Vehicle
        </Link>
        <Link href="/delivery?tab=earnings" className={tabClass(tab === 'earnings')}>
          <Wallet className="w-4 h-4" /> Earnings
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {tab === 'orders' && (
          <DeliveryOrderList orders={assignedOrders} />
        )}

        {tab === 'history' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-50">
              <h3 className="font-bold text-gray-900">Completed Deliveries</h3>
            </div>
            {history.length === 0 ? (
              <div className="p-12 text-center text-gray-400 italic">No history found yet.</div>
            ) : (
              <ul className="divide-y divide-gray-50">
                {history.map(order => (
                  <li key={order.id} className="p-6 flex justify-between items-center">
                    <div>
                      <p className="font-bold text-gray-900">Order #{order.id.slice(0, 8)}</p>
                      <p className="text-xs text-gray-500">Delivered on {new Date(order.updatedAt).toLocaleDateString()}</p>
                    </div>
                    <span className="bg-green-100 text-green-700 text-[10px] font-black px-2 py-1 rounded-full uppercase">
                      {order.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {tab === 'profile' && (
          <div className="max-w-2xl mx-auto w-full">
            <DeliveryProfile user={user} />
          </div>
        )}

        {tab === 'earnings' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Today's Earnings</p>
              <p className="text-4xl font-black text-gray-900 mt-2">$0.00</p>
              <p className="text-xs text-green-500 font-bold mt-1">+0% from yesterday</p>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Total Deliveries</p>
              <p className="text-4xl font-black text-gray-900 mt-2">{history.length}</p>
              <p className="text-xs text-indigo-500 font-bold mt-1">Lifetime performance</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
