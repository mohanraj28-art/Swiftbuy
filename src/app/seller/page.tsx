import prisma from '@/lib/prisma';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import Link from 'next/link';
import { addProduct } from './actions';
import { 
  PackagePlus, 
  LayoutDashboard, 
  Image as ImageIcon, 
  LineChart, 
  Package, 
  ShoppingBag, 
  UserCircle 
} from 'lucide-react';

import InventoryItem from '@/components/InventoryItem';
import SellerAnalytics from '@/components/SellerAnalytics';
import SellerOrders from '@/components/SellerOrders';
import SellerProfile from '@/components/SellerProfile';

export default async function SellerDashboard({
  searchParams,
}: {
  searchParams: Promise<{ view?: string, tab?: string }>;
}) {
  const { view = 'my', tab = 'overview' } = await searchParams;
  const authData = await auth();
  
  if (!authData.userId) return null;

  const user = await prisma.user.findUnique({
    where: { clerkId: authData.userId },
    include: {
      products: {
        include: { category: true }
      }
    }
  });

  if (!user) return null;

  const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });

  // Fetch all orders that contain products from this seller
  const orders = await prisma.order.findMany({
    where: {
      items: {
        some: {
          product: { sellerId: user.id }
        }
      }
    },
    include: {
      items: {
        include: { product: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  // Calculate analytics
  const sellerProducts = user.products;
  const lowStockProducts = sellerProducts.filter(p => p.stock <= p.lowStockThreshold);
  
  const revenue = orders.reduce((acc, order) => {
    const sellerItems = order.items.filter(i => i.product.sellerId === user.id);
    return acc + sellerItems.reduce((sum, i) => sum + (i.price * i.quantity), 0);
  }, 0);

  const productsToDisplay = view === 'my' 
    ? sellerProducts 
    : await prisma.product.findMany({ 
        include: { category: true },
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
            <LayoutDashboard className="w-10 h-10 text-indigo-600" />
            Seller Hub
          </h1>
          <p className="text-gray-500 font-medium mt-1">Grow your business and manage your inventory effortlessly.</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-gray-100 pb-6">
        <Link href="/seller?tab=overview" className={tabClass(tab === 'overview')}>
          <LineChart className="w-4 h-4" /> Overview
        </Link>
        <Link href="/seller?tab=products" className={tabClass(tab === 'products')}>
          <Package className="w-4 h-4" /> Products
        </Link>
        <Link href="/seller?tab=orders" className={tabClass(tab === 'orders')}>
          <ShoppingBag className="w-4 h-4" /> Orders
        </Link>
        <Link href="/seller?tab=profile" className={tabClass(tab === 'profile')}>
          <UserCircle className="w-4 h-4" /> Business Profile
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {/* TAB 1: OVERVIEW */}
        {tab === 'overview' && (
          <SellerAnalytics stats={{ revenue, ordersCount: orders.length }} lowStockProducts={lowStockProducts} />
        )}

        {/* TAB 2: PRODUCTS */}
        {tab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-fit sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <PackagePlus className="w-6 h-6 text-indigo-500" />
                Add New Product
              </h2>
              <form action={addProduct} className="space-y-4">
                <div className="space-y-4">
                  <input required name="title" className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="Product Title" />
                  <select name="categoryId" className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white">
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                  <textarea required name="description" rows={3} className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="Description" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required name="price" type="number" step="0.01" className="p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="Price" />
                    <input name="discountPrice" type="number" step="0.01" className="p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="Discount (Opt)" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input required name="stock" type="number" className="p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="Initial Stock" />
                    <input name="lowStockThreshold" type="number" className="p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="Low Alert At" />
                  </div>
                  <input name="imageUrl" type="url" className="w-full p-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-indigo-500 text-sm" placeholder="Image URL" />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white rounded-xl py-4 font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 mt-4">
                  Publish to Store
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900 ml-2">
                  {view === 'my' ? 'Your Inventory' : 'All Marketplace Products'}
                </h2>
                <div className="flex bg-gray-50 p-1 rounded-xl">
                  <Link href="/seller?tab=products&view=my" className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${view === 'my' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400'}`}>My Items</Link>
                  <Link href="/seller?tab=products&view=all" className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${view === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400'}`}>Global</Link>
                </div>
              </div>
              
              <div className="bg-white shadow-sm border border-gray-100 rounded-3xl overflow-hidden">
                <ul className="divide-y divide-gray-50">
                  {productsToDisplay.map((product) => (
                    <InventoryItem 
                      key={product.id} 
                      product={product} 
                      categories={categories} 
                      currentUserId={user.id}
                    />
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS */}
        {tab === 'orders' && (
          <SellerOrders orders={orders} sellerId={user.id} />
        )}

        {/* TAB 4: PROFILE */}
        {tab === 'profile' && (
          <div className="max-w-2xl mx-auto w-full">
            <SellerProfile user={user} />
          </div>
        )}
      </div>
    </div>
  );
}
