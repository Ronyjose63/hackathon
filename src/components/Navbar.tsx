import React from 'react';
import { ShoppingBag, Search, Menu, User } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onCartClick }) => {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <button className="lg:hidden p-2 text-neutral-600 hover:text-neutral-900 transition-colors">
            <Menu className="h-6 w-6" />
          </button>
          <a href="/" className="flex items-center gap-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-neutral-900">PNW<span className="text-blue-600">X-RAY</span></span>
          </a>
        </div>

        <div className="hidden lg:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Shop All</a>
          <a href="#" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">New Arrivals</a>
          <a href="#" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">Collections</a>
          <a href="#" className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors">About</a>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <button className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors">
            <Search className="h-5 w-5" />
          </button>
          <button className="hidden sm:block p-2 text-neutral-600 hover:text-neutral-900 transition-colors">
            <User className="h-5 w-5" />
          </button>
          <button 
            onClick={onCartClick}
            className="group relative p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <motion.span 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-neutral-900 text-[10px] font-bold text-white"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};
