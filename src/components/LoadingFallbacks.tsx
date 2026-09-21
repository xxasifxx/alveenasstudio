import React from 'react';
import { motion } from 'framer-motion';
import { Aperture } from 'lucide-react';

/**
 * §4.1 Route Suspense fallback — understated editorial loader.
 * No script fonts, no sentimentality: geometric aperture mark,
 * monospaced metadata, institutional confidence line.
 */
export const PageLoader = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f7] px-6">
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="relative mb-6 flex h-14 w-14 items-center justify-center"
    >
      <span
        className="absolute inset-0 rounded-full border border-yellow-700/20 animate-ping"
        style={{ animationDuration: '2.4s' }}
        aria-hidden="true"
      />
      <Aperture
        className="h-10 w-10 text-yellow-700/80 animate-spin"
        style={{ animationDuration: '3.5s' }}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </motion.div>

    <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-stone-500">
      Photo Studio Network
    </p>
    <h2 className="mt-3 font-playfair text-xl text-stone-800">Loading Visual Archive&hellip;</h2>
    <p className="mt-2 font-mono text-[11px] tracking-wide text-stone-400">
      Guaranteed lead locks &middot; Protected milestone payments &middot; Your files held by the network
    </p>
  </div>
);

/**
 * §4.2 Component Suspense fallback — minimal micro-loader for embedded
 * async modules (galleries, matcher stages). Low visual footprint.
 */
export const AsyncBoundaryLoader = () => (
  <div className="flex min-h-24 items-center justify-center p-6" role="status">
    <span
      className="h-2 w-2 rounded-full bg-yellow-600/70 animate-pulse"
      aria-hidden="true"
    />
    <span className="ml-2.5 text-sm text-stone-500">Loading production details&hellip;</span>
  </div>
);
