import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutPage } from './components/CheckoutPage';
import { PRODUCTS } from './data';
import { Product, CartItem } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [view, setView] = useState<'store' | 'checkout'>('store');

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map((p) => p.category)))];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter((p) => p.category === activeCategory);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
      )
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setIsCartOpen(false);
    setView('checkout');
    window.scrollTo(0, 0);
  };

  const handlePaymentSuccess = () => {
    setCart([]);
    setView('store');
    window.scrollTo(0, 0);
  };

  if (view === 'checkout') {
    return (
      <CheckoutPage 
        items={cart} 
        total={cartTotal} 
        onBack={() => setView('store')} 
        onSuccess={handlePaymentSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />
      
      <main className="flex-grow">
        <Hero />

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div>
              <h2 className="font-serif text-3xl font-bold text-neutral-900 sm:text-4xl">Medical Equipment</h2>
              <p className="mt-2 text-neutral-500">Professional grade radiology solutions for clinical excellence.</p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-6 py-2 text-sm font-medium transition-all ${
                    activeCategory === category
                      ? 'bg-neutral-900 text-white shadow-lg'
                      : 'bg-white text-neutral-600 hover:bg-neutral-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </AnimatePresence>
          </div>
        </section>

        <section className="bg-neutral-100 py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="font-serif text-4xl font-bold text-neutral-900 sm:text-5xl">
                  Precision & <br />
                  <span className="italic text-blue-600">Safety</span>
                </h2>
                <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
                  Pacific Northwest X-Ray Inc is committed to providing the highest standards of diagnostic imaging equipment. Our products undergo rigorous testing to ensure maximum radiation safety and clinical accuracy, helping healthcare providers deliver better patient outcomes.
                </p>
                <div className="mt-10 grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-2xl font-bold text-neutral-900">ISO</p>
                    <p className="text-sm text-neutral-500 uppercase tracking-wider">Certified Quality</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-neutral-900">24/7</p>
                    <p className="text-sm text-neutral-500 uppercase tracking-wider">Technical Support</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200" 
                    alt="Radiology Lab" 
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-neutral-900 px-6 py-16 text-center sm:px-12 sm:py-24">
            <h2 className="font-serif text-3xl font-bold text-white sm:text-5xl">Stay Updated on Tech</h2>
            <p className="mx-auto mt-4 max-w-lg text-neutral-400">
              Subscribe to our technical newsletter for the latest in radiology advancements and safety protocols.
            </p>
            <form className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row">
              <input
                type="email"
                placeholder="Hospital/Clinic Email"
                className="w-full rounded-full bg-white/10 px-6 py-4 text-white placeholder-neutral-500 outline-none ring-1 ring-white/20 focus:ring-white/40"
              />
              <button className="rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-blue-700 whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-neutral-200 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
            <div className="col-span-1 md:col-span-1">
              <span className="font-serif text-2xl font-bold tracking-tight text-neutral-900">PNW<span className="text-blue-600">X-RAY</span></span>
              <p className="mt-4 text-sm text-neutral-500 leading-relaxed">
                Professional supplier of professional X-ray and radiology equipment for modern medical facilities since 1988.
              </p>
              <div className="mt-6 flex gap-4">
                <Instagram className="h-5 w-5 text-neutral-400 hover:text-neutral-900 cursor-pointer transition-colors" />
                <Twitter className="h-5 w-5 text-neutral-400 hover:text-neutral-900 cursor-pointer transition-colors" />
                <Facebook className="h-5 w-5 text-neutral-400 hover:text-neutral-900 cursor-pointer transition-colors" />
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest">Products</h3>
              <ul className="mt-4 space-y-2 text-sm text-neutral-500">
                <li><a href="#" className="hover:text-neutral-900">Digital Imaging</a></li>
                <li><a href="#" className="hover:text-neutral-900">Protection Gear</a></li>
                <li><a href="#" className="hover:text-neutral-900">X-Ray Units</a></li>
                <li><a href="#" className="hover:text-neutral-900">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest">Support</h3>
              <ul className="mt-4 space-y-2 text-sm text-neutral-500">
                <li><a href="#" className="hover:text-neutral-900">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-neutral-900">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-neutral-900">FAQs</a></li>
                <li><a href="#" className="hover:text-neutral-900">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest">Partners</h3>
              <ul className="mt-4 space-y-2 text-sm text-neutral-500">
                <li>Rajasthan Medical Services Corp.</li>
                <li>Narang Medical</li>
                <li>Medical EXPO</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-neutral-900 uppercase tracking-widest">Contact</h3>
              <ul className="mt-4 space-y-2 text-sm text-neutral-500">
                <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@lumina.com</li>
                <li>123 Minimalist Way</li>
                <li>Design District, CA 90210</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t border-neutral-100 pt-8 text-center text-xs text-neutral-400">
            <p>© 2026 Pacific Northwest X-Ray Inc. All rights reserved. Precision in every pixel.</p>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
