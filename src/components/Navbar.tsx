import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';
import { ShoppingCart, Package, Users, Truck, LayoutDashboard, RotateCcw } from 'lucide-react';
import CartButton from './CartButton';
import LocationSelector from './LocationSelector';

export default function Navbar({ role }: { role: string }) {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-black/80 border-b border-gray-800 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2 group shrink-0">
              <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 text-white p-2 rounded-xl group-hover:scale-105 transition-all shadow-lg shadow-indigo-500/20">
                <Package className="w-6 h-6" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all">
                SwiftBuy
              </span>
            </Link>

            {role === 'customer' && <LocationSelector />}
          </div>

          <div className="flex items-center space-x-6">
            {role === 'customer' && (
              <>
                <Link href="/shop" className="text-gray-300 hover:text-white transition flex flex-col items-start leading-tight group">
                  <span className="text-[10px] text-gray-500 font-medium">Browse</span>
                  <span className="text-sm font-bold group-hover:text-indigo-400 transition-colors">Products</span>
                </Link>
                <Link href="/orders" className="text-gray-300 hover:text-white transition flex flex-col items-start leading-tight group">
                  <span className="text-[10px] text-gray-500 font-medium">Returns</span>
                  <span className="text-sm font-bold group-hover:text-indigo-400 transition-colors">& Orders</span>
                </Link>
              </>
            )}
            
            {role === 'seller' && (
              <Link href="/seller" className="text-gray-300 hover:text-white transition flex items-center gap-2 text-sm font-bold bg-gray-800 px-4 py-2 rounded-full border border-gray-700">
                <LayoutDashboard className="w-4 h-4 text-indigo-400" /> Dashboard
              </Link>
            )}

            {role === 'admin' && (
              <Link href="/admin" className="text-gray-300 hover:text-white transition flex items-center gap-2 text-sm font-bold bg-red-900/20 text-red-400 px-4 py-2 rounded-full border border-red-900/30">
                <Users className="w-4 h-4" /> Admin Panel
              </Link>
            )}

            {role === 'delivery' && (
              <Link href="/delivery" className="text-gray-300 hover:text-white transition flex items-center gap-2 text-sm font-bold bg-green-900/20 text-green-400 px-4 py-2 rounded-full border border-green-900/30">
                <Truck className="w-4 h-4" /> Deliveries
              </Link>
            )}

            {role === 'customer' && (
              <CartButton />
            )}

            <div className="h-6 w-[1px] bg-gray-700 mx-2"></div>
            <UserButton 
              appearance={{
                elements: {
                  avatarBox: "w-9 h-9 ring-2 ring-indigo-500 ring-offset-2 ring-offset-black transition-all hover:scale-110"
                }
              }}
              afterSignOutUrl="/" 
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
