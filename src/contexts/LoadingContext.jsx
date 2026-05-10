import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const LoadingContext = createContext();

export const useLoading = () => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useLoading must be used within LoadingProvider');
  }
  return context;
};

export const LoadingProvider = ({ children }) => {
  const [loadingCount, setLoadingCount] = useState(0);
  const [progress, setProgress] = useState(0);

  const startLoading = useCallback(() => {
    setLoadingCount(prev => {
      const newCount = prev + 1;
      if (newCount === 1) {
        // Start progress simulation when first load begins
        setProgress(0);
      }
      return newCount;
    });
  }, []);

  const stopLoading = useCallback(() => {
    setLoadingCount(prev => {
      const newCount = Math.max(0, prev - 1);
      if (newCount === 0) {
        // Snap to 100% and fade out
        setProgress(100);
      }
      return newCount;
    });
  }, []);

  // Simulate real-time progress: ease-out curve, ~2-4s duration
  useEffect(() => {
    if (loadingCount > 0 && progress < 90) {
      const interval = setInterval(() => {
        setProgress(prev => {
          const increment = (Math.random() * 5 + 2); // 2-7% per tick, variable for 'real-time' feel
          return Math.min(90, prev + increment); // Cap at 90%, snap to 100% on stop
        });
      }, 150);
      return () => clearInterval(interval);
    }
  }, [loadingCount, progress]);

  const showLoader = loadingCount > 0;
  const value = { startLoading, stopLoading, showLoader, progress };

  return (
    <LoadingContext.Provider value={value}>
      {children}
    </LoadingContext.Provider>
  );
};
