import Link from 'next/link';
import { ShoppingBag, ShieldCheck, Truck, Store, ArrowRight, Mail, Lock, UserCheck } from 'lucide-react';
import { selectRoleAndLogin } from './auth-actions';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative isolate pt-14 pb-20 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-6xl font-black tracking-tight text-gray-900 sm:text-7xl">
              SwiftBuy
              <span className="block text-indigo-600">Premium Marketplace</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 font-medium">
              The future of multi-vendor commerce. Built for speed, security, and the ultimate shopping experience.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Branding & Info */}
            <div className="space-y-12">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                    <Store className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold">Global Sellers</h3>
                  <p className="text-sm text-gray-500">Access products from verified vendors worldwide.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold">Secure Auth</h3>
                  <p className="text-sm text-gray-500">Enterprise-grade security with role-based access.</p>
                </div>
              </div>
              
              <div className="bg-gray-50 p-8 rounded-[40px] border border-gray-100">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Current Status</p>
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <p className="text-xl font-black text-gray-900">Alpha Live & Ready</p>
                </div>
                <p className="mt-2 text-sm text-gray-500">Select your role on the right to enter the platform simulator.</p>
              </div>
            </div>

            {/* Right: Premium Role Selection Form */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[48px] blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-white p-10 rounded-[40px] shadow-2xl border border-gray-100">
                <div className="mb-8">
                  <h2 className="text-2xl font-black text-gray-900">Get Started</h2>
                  <p className="text-sm text-gray-500 mt-1">Select your role to access the dashboard.</p>
                </div>

                <form action={selectRoleAndLogin} className="space-y-6">
                  {/* Credentials */}
                  <div className="space-y-4">
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        name="email"
                        type="email" 
                        placeholder="Email Address" 
                        required
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-bold"
                      />
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input 
                        type="password" 
                        placeholder="Password" 
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm font-bold"
                      />
                    </div>
                  </div>

                  {/* Role Selector */}
                  <div className="space-y-3">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest ml-1">Select Identity</p>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { id: 'customer', label: 'Customer', icon: ShoppingBag, color: 'text-blue-500' },
                        { id: 'seller', label: 'Seller', icon: Store, color: 'text-indigo-500' },
                        { id: 'admin', label: 'Admin', icon: ShieldCheck, color: 'text-red-500' },
                        { id: 'delivery', label: 'Delivery', icon: Truck, color: 'text-orange-500' },
                      ].map((role) => (
                        <label key={role.id} className="relative flex items-center cursor-pointer group/item">
                          <input type="radio" name="role" value={role.id} className="peer sr-only" required />
                          <div className="w-full p-4 bg-gray-50 border-2 border-transparent rounded-2xl peer-checked:border-indigo-600 peer-checked:bg-indigo-50/50 transition-all group-hover/item:bg-gray-100">
                            <div className="flex flex-col items-center gap-2">
                              <role.icon className={`w-6 h-6 ${role.color}`} />
                              <span className="text-xs font-bold text-gray-900">{role.label}</span>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
                  >
                    Enter Platform
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>

                <p className="mt-8 text-center text-xs text-gray-400">
                  By entering, you agree to our Terms of Service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="py-10 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Built for Scale & Performance • SwiftBuy 2026
          </p>
        </div>
      </div>
    </main>
  );
}
