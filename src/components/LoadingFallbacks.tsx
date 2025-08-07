import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Camera, Star } from 'lucide-react';

export const PageLoader = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black cultural-pattern">
    <div className="relative mb-8">
      {/* Enhanced ornate loading spinner with motion and gold shimmer */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-16 h-16 ornate-border-deluxe rounded-full"
      >
        <div className="absolute inset-2 rounded-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 animate-spin">
          <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center">
            <Camera className="w-6 h-6 text-yellow-400" />
          </div>
        </div>
      </motion.div>
      
      {/* Decorative elements with motion */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="absolute -top-4 -left-4 w-2 h-2 bg-yellow-400/60 rounded-full animate-pulse"
      ></motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute -bottom-4 -right-4 w-2 h-2 bg-yellow-400/60 rounded-full animate-pulse animation-delay-1000"
      ></motion.div>
    </div>
    
    {/* Sacred loading message with motion */}
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="text-center"
    >
      <h2 className="text-2xl font-ballet gold-text-gradient mb-2">Sacred Moments</h2>
      <p className="text-gray-400 font-playfair italic">Loading your story...</p>
    </motion.div>
  </div>
);

export const ComponentLoader = () => (
  <div className="flex flex-col items-center justify-center p-8">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="relative mb-4"
    >
      <div className="relative w-10 h-10 ornate-border rounded-full">
        <div className="absolute inset-1 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-500 animate-spin">
          <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center">
            <Heart className="w-4 h-4 text-yellow-400" />
          </div>
        </div>
      </div>
    </motion.div>
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="text-sm text-gray-400 font-playfair italic"
    >
      Preparing...
    </motion.p>
  </div>
);

export const SectionLoader = () => (
  <div className="w-full h-64 flex flex-col items-center justify-center bg-gradient-to-br from-gray-900/50 to-black/50 rounded-lg ornate-border cultural-pattern">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative mb-6"
    >
      <div className="relative w-12 h-12 ornate-border-deluxe rounded-full">
        <div className="absolute inset-1 rounded-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 animate-spin">
          <div className="absolute inset-1 rounded-full bg-black flex items-center justify-center">
            <Star className="w-5 h-5 text-yellow-400" />
          </div>
        </div>
      </div>
      
      {/* Floating decorative elements with motion */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="absolute -top-2 -left-2 w-1.5 h-1.5 bg-yellow-400/40 rounded-full animate-float"
      ></motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute -bottom-2 -right-2 w-1.5 h-1.5 bg-yellow-400/40 rounded-full animate-float animation-delay-1000"
      ></motion.div>
    </motion.div>
    
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="text-center space-y-2"
    >
      <div className="flex space-x-1 justify-center">
        <div className="w-2 h-2 bg-yellow-400/60 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-yellow-400/60 rounded-full animate-pulse animation-delay-200"></div>
        <div className="w-2 h-2 bg-yellow-400/60 rounded-full animate-pulse animation-delay-1000"></div>
      </div>
      <p className="text-sm text-gray-400 font-playfair italic">Crafting beautiful moments...</p>
    </motion.div>
  </div>
);

// Portfolio-specific skeleton loader (from Performance Specialist)
export const PortfolioSkeleton = () => (
  <div className="space-y-8">
    {[1, 2, 3].map((index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="relative mb-8"
      >
        {/* Reel title skeleton */}
        <div className="flex items-center justify-between mb-4">
          <div className="h-6 bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 rounded w-64 skeleton-loading"></div>
          <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-32 skeleton-loading"></div>
        </div>
        
        {/* Film reel container skeleton */}
        <div className="bg-black/50 rounded-xl border border-yellow-400/20 p-4">
          <div className="flex gap-4">
            {[1, 2, 3, 4, 5].map((imgIndex) => (
              <div key={imgIndex} className="flex-shrink-0 w-64 h-40 relative">
                {/* Image skeleton with ornate styling */}
                <div className="w-full h-full bg-gradient-to-br from-gray-700/30 to-gray-800/30 rounded-lg border border-yellow-400/30 skeleton-loading"></div>
                
                {/* Film perforations */}
                <div className="absolute left-0 top-0 bottom-0 w-4 bg-black/80 flex flex-col justify-evenly items-center">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-2 h-1 bg-yellow-400/30 rounded-full animate-pulse-soft" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    ))}
  </div>
);

// Service section skeleton (from Performance Specialist)
export const ServicesSkeleton = () => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[1, 2, 3, 4, 5, 6].map((index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded-xl border border-yellow-400/20 p-6 ornate-border"
      >
        {/* Service icon skeleton */}
        <div className="w-12 h-12 bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 rounded-lg mb-4 skeleton-loading"></div>
        
        {/* Service title skeleton */}
        <div className="h-6 bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 rounded mb-3 skeleton-loading"></div>
        
        {/* Service description skeleton */}
        <div className="space-y-2 mb-4">
          <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded skeleton-loading"></div>
          <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-3/4 skeleton-loading"></div>
        </div>
        
        {/* Price skeleton */}
        <div className="h-8 bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 rounded w-24 skeleton-loading"></div>
      </motion.div>
    ))}
  </div>
);

// Contact form skeleton (from Performance Specialist)
export const ContactSkeleton = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="max-w-2xl mx-auto bg-gradient-to-br from-gray-800/30 to-gray-900/30 rounded-xl border border-yellow-400/20 p-8 ornate-border"
  >
    <div className="space-y-6">
      {/* Form title skeleton */}
      <div className="text-center">
        <div className="h-8 bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 rounded w-64 mx-auto mb-2 skeleton-loading"></div>
        <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-48 mx-auto skeleton-loading"></div>
      </div>
      
      {/* Form fields skeleton */}
      {[1, 2, 3, 4].map((index) => (
        <div key={index} className="space-y-2">
          <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-20 skeleton-loading"></div>
          <div className={`h-${index === 4 ? '24' : '12'} bg-gradient-to-r from-gray-700/20 to-gray-700/10 rounded border border-yellow-400/20 skeleton-loading`}></div>
        </div>
      ))}
      
      {/* Submit button skeleton */}
      <div className="h-12 bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 rounded-lg skeleton-loading"></div>
    </div>
  </motion.div>
);

// Image gallery modal skeleton (from Performance Specialist)
export const ImageModalSkeleton = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3 }}
    className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-8"
  >
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="max-w-4xl w-full bg-black border border-yellow-400/20 rounded-xl p-8"
    >
      <div className="grid md:grid-cols-2 gap-8">
        {/* Image skeleton */}
        <div className="w-full h-96 bg-gradient-to-br from-gray-700/30 to-gray-800/30 rounded-lg skeleton-loading"></div>
        
        {/* Content skeleton */}
        <div className="space-y-4">
          {/* Title skeleton */}
          <div className="h-8 bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 rounded w-3/4 skeleton-loading"></div>
          
          {/* Description skeleton */}
          <div className="space-y-2">
            <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded skeleton-loading"></div>
            <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-5/6 skeleton-loading"></div>
            <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-4/5 skeleton-loading"></div>
          </div>
          
          {/* Metadata skeleton */}
          <div className="space-y-3">
            <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-1/2 skeleton-loading"></div>
            <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-2/3 skeleton-loading"></div>
            <div className="h-4 bg-gradient-to-r from-gray-600/20 to-gray-600/10 rounded w-3/4 skeleton-loading"></div>
          </div>
        </div>
      </div>
      
      {/* Close button skeleton */}
      <div className="mt-6 h-10 bg-gradient-to-r from-yellow-400/20 to-yellow-400/10 rounded-lg w-20 skeleton-loading"></div>
    </motion.div>
  </motion.div>
);

// New ornate empty state component
export const EmptyState = ({ 
  title = "No moments captured yet", 
  description = "Your beautiful story is waiting to be told",
  icon: Icon = Camera 
}: {
  title?: string;
  description?: string;
  icon?: React.ComponentType<any>;
}) => (
  <div className="flex flex-col items-center justify-center p-12 text-center">
    <div className="relative mb-6">
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 ornate-border flex items-center justify-center">
        <Icon className="w-8 h-8 text-yellow-400/60" />
      </div>
      <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400/40 rounded-full"></div>
    </div>
    
    <h3 className="text-xl font-playfair gold-text-gradient mb-2">{title}</h3>
    <p className="text-gray-400 font-inter max-w-sm">{description}</p>
  </div>
);

// Alias for ComponentSkeleton (backward compatibility)
export const ComponentSkeleton = ComponentLoader;
