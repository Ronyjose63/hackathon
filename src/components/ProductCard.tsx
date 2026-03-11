import React, { useState } from 'react';
import { Plus, Maximize2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  const [showQuickView, setShowQuickView] = useState(false);

  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all hover:shadow-md"
      >
        <div className="aspect-[4/5] overflow-hidden bg-neutral-100">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 transition-opacity group-hover:opacity-100">
            <button 
              onClick={() => onAddToCart(product)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-900 shadow-lg transition-transform hover:scale-110 active:scale-95"
              title="Add to Cart"
            >
              <Plus className="h-5 w-5" />
            </button>
            <button 
              onClick={() => setShowQuickView(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-neutral-900 shadow-lg transition-transform hover:scale-110 active:scale-95"
              title="Quick View"
            >
              <Maximize2 className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-4">
          <div className="mb-1 flex items-center justify-between">
            <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">{product.category}</p>
            <p className="text-sm font-semibold text-neutral-900">${product.price.toLocaleString()}</p>
          </div>
          <h3 className="text-base font-medium text-neutral-900 line-clamp-1">{product.name}</h3>
          <p className="mt-1 text-sm text-neutral-500 line-clamp-2">{product.description}</p>
        </div>
      </motion.div>

      <AnimatePresence>
        {showQuickView && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowQuickView(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            >
              <button 
                onClick={() => setShowQuickView(false)}
                className="absolute top-4 right-4 z-10 rounded-full bg-white/80 p-2 text-neutral-900 backdrop-blur-sm hover:bg-white transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
              
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-square bg-neutral-100">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="h-full w-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex flex-col p-8 sm:p-12">
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">{product.category}</p>
                  <h2 className="mt-2 font-serif text-3xl font-bold text-neutral-900">{product.name}</h2>
                  <p className="mt-4 text-2xl font-semibold text-neutral-900">${product.price.toLocaleString()}</p>
                  <div className="mt-6 h-px w-full bg-neutral-100" />
                  <p className="mt-6 text-neutral-600 leading-relaxed">{product.description}</p>
                  
                  <div className="mt-auto pt-8">
                    <button 
                      onClick={() => {
                        onAddToCart(product);
                        setShowQuickView(false);
                      }}
                      className="w-full rounded-full bg-neutral-900 py-4 text-sm font-bold text-white transition-all hover:bg-neutral-800 active:scale-[0.98]"
                    >
                      Add to Shopping Bag
                    </button>
                    <p className="mt-4 text-center text-[10px] text-neutral-400 uppercase tracking-widest">
                      Free Shipping on All Medical Equipment
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
