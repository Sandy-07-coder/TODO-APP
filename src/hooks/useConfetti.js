import { useCallback, useState } from 'react';
import confetti from 'canvas-confetti';

/**
 * Hook to handle confetti animation
 * @returns {{ triggerConfetti: (config?: Object) => Promise<void>, isAnimating: boolean, stopConfetti: () => void }}
 */
export const useConfetti = () => {
  const [isAnimating, setIsAnimating] = useState(false);

  // Check if user prefers reduced motion
  const prefersReducedMotion = () => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  const triggerConfetti = useCallback(async (config = {}) => {
    // Skip animation if user prefers reduced motion
    if (prefersReducedMotion()) {
      return;
    }

    try {
      setIsAnimating(true);

      const { particleCount = 100, duration = 3000 } = config;

      await confetti({
        particleCount,
        spread: 70,
        origin: { y: 0.6 },
      });

      // Auto-stop after duration
      setTimeout(() => {
        setIsAnimating(false);
      }, duration);
    } catch (error) {
      console.error('Confetti animation error:', error);
      setIsAnimating(false);
    }
  }, []);

  const stopConfetti = useCallback(() => {
    confetti.reset();
    setIsAnimating(false);
  }, []);

  return { triggerConfetti, isAnimating, stopConfetti };
};
