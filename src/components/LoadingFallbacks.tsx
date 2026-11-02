import React from 'react';
import { motion } from 'framer-motion';
import crestAsset from '@/assets/dignitas-crest.png.asset.json';
import { BRAND_NAME } from '@/components/BrandLockup';

/**
 * §4.1 Route Suspense fallback — understated editorial loader.
 * No script fonts, no sentimentality: the Dignitas crest,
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
      <img
        src={crestAsset.url}
        alt=""
        aria-hidden="true"
        width={256}
        height={256}
        className="h-11 w-11 border border-bronze/40"
      />
    </motion.div>

    <p className="font-mono text-sm uppercase tracking-[0.12em] text-stone-700">
      {BRAND_NAME}
    </p>
    <h2 className="mt-3 font-playfair text-xl text-stone-800">Loading Visual Archive&hellip;</h2>
    <p className="mt-2 font-mono text-sm tracking-wide text-stone-700">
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
    <span className="ml-2.5 text-sm text-stone-700">Loading production details&hellip;</span>
  </div>
);
