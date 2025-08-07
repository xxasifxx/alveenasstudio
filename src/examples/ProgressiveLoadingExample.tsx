import React from 'react';
// Temporarily disabled - needs interface alignment with ProgressiveLoadingProvider
// This file needs to be updated to match the current ProgressiveLoadingContextValue interface

const ProgressivePageExample: React.FC = () => {
  return (
    <div className="progressive-page">
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black">
        <div className="text-center text-white">
          <h1 className="text-4xl font-ballet gold-text-gradient mb-4">
            Progressive Loading Example
          </h1>
          <p className="text-gray-300 font-playfair">
            This example is temporarily disabled while interfaces are aligned.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProgressivePageExample;
export {
  ProgressivePageExample
};