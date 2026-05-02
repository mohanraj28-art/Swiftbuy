import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { 
  ShieldCheck, 
  Users, 
  Package, 
  ShoppingBag, 
  Settings, 
  BarChart3,
  LayoutDashboard
} from 'lucide-react';
import Link from 'next/link';
import AdminAnalytics from '@/components/AdminAnalytics';
import AdminUserManager from '@/components/AdminUserManager';
import AdminProductModerator from '@/components/AdminProductModerator';

export default async function AdminDashboard({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const { tab = 'overview' } = await searchParams;
  const authData = await auth();
  
  if (!authData.userId) return null;

  const admin = await prisma.user.findUnique({
    where: { clerkId: authData.userId }
  });

  if (!admin || admin.role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <ShieldCheck className="w-16 h-16 text-red-500" />
        <h1 className="text-2xl font-bold">Access Restricted</h1>
        <p className="text-gray-500">Only authorized administrators can access this panel.</p>
        <Link href="/" className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold">Return Home</Link>
      </div>
    );
  }

  // Fetch all data for the platform
  const usersCount = await prisma.user.count();
  const ordersCount = await prisma.order.count();
  const revenueResult = await prisma.order.aggregate({ _sum: { totalAmount: true } });
  const revenue = revenueResult._sum.totalAmount || 0;
  
  const allUsers = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
  const allProducts = await prisma.product.findMany({ 
    include: { seller: true },
    orderBy: { createdAt: 'desc' } 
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
            <ShieldCheck className="w-10 h-10 text-indigo-600" />
            Admin Hub
          </h1>
          <p className="text-gray-500 font-medium mt-1">Platform-wide management and system configuration.</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-gray-100 pb-6">
        <Link href="/admin?tab=overview" className={tabClass(tab === 'overview')}>
          <BarChart3 className="w-4 h-4" /> Platform Insights
        </Link>
        <Link href="/admin?tab=users" className={tabClass(tab === 'users')}>
          <Users className="w-4 h-4" /> User Management
        </Link>
        <Link href="/admin?tab=products" className={tabClass(tab === 'products')}>
          <Package className="w-4 h-4" /> Moderation
        </Link>
        <Link href="/admin?tab=orders" className={tabClass(tab === 'orders')}>
          <ShoppingBag className="w-4 h-4" /> Global Orders
        </Link>
        <Link href="/admin?tab=settings" className={tabClass(tab === 'settings')}>
          <Settings className="w-4 h-4" /> System Config
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {tab === 'overview' && (
          <AdminAnalytics stats={{ revenue, ordersCount, usersCount }} />
        )}

        {tab === 'users' && (
          <AdminUserManager users={allUsers} />
        )}

        {tab === 'products' && (
          <AdminProductModerator products={allProducts} />
        )}

        {tab === 'orders' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
            <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold">Global Order Ledger</h3>
            <p className="text-gray-500 max-w-md mx-auto mt-2">All orders across the platform are logged here. In a production build, this would include dispute handling and refund tools.</p>
          </div>
        )}

        {tab === 'settings' && (
          <div className="max-w-xl bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
              <Settings className="w-5 h-5 text-indigo-500" />
              Platform Settings
            </h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Platform Commission Fee (%)</label>
                <input type="number" defaultValue={15} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500" />
                <p className="text-[10px] text-gray-400">Current fee applied to all successful seller transactions.</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700">Site Branding Name</label>
                <input type="text" defaultValue="SwiftBuy" className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500" />
              </div>
              <button className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold shadow-lg shadow-indigo-100">
                Update Global Config
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
