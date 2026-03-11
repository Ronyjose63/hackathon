import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-[80vh] w-full overflow-hidden bg-neutral-900">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=2000"
          alt="Radiology Equipment"
          className="h-full w-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/80 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto flex h-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="mb-4 inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-400 backdrop-blur-sm">
            Medical Grade Precision
          </span>
          <h1 className="font-serif text-5xl font-bold tracking-tight text-white sm:text-7xl lg:text-8xl">
            Advanced <br />
            <span className="italic text-blue-400">Radiology</span> Solutions
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-neutral-300 sm:text-xl">
            Equipping modern healthcare facilities with state-of-the-art X-ray technology, protection gear, and diagnostic accessories.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button className="flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-blue-700 hover:scale-105 active:scale-95">
              Browse Equipment
              <ArrowRight className="h-4 w-4" />
            </button>
            <button className="rounded-full border border-white/30 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-white/10">
              Technical Support
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
