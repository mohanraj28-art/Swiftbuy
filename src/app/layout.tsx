import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import { auth } from '@clerk/nextjs/server';
import Navbar from '@/components/Navbar';
import { CartProvider } from '@/context/CartContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SwiftBuy',
  description: 'A modern e-commerce platform',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authData = await auth();
  const role = (authData?.sessionClaims?.metadata as { role?: string })?.role || 'customer';

  return (
    <ClerkProvider>
      <CartProvider>
        <html lang="en">
          <body className={`${inter.className} bg-gray-50 min-h-screen`}>
            {authData.userId && <Navbar role={role} />}
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
              {children}
            </main>
          </body>
        </html>
      </CartProvider>
    </ClerkProvider>
  );
}
