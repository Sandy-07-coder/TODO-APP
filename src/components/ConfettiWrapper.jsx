import React from 'react';

/**
 * ConfettiWrapper component - shows confetti on task completion
 * @param {Object} props
 * @param {React.ReactNode} props.children - Child components
 * @param {() => void} props.triggerConfetti - Function to trigger confetti
 * @param {boolean} props.isAnimating - Animation state
 */
const ConfettiWrapper = ({ children, triggerConfetti, isAnimating }) => {
  return (
    <div className="relative">
      {children}
      {isAnimating && (
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
          <div className="text-4xl animate-bounce">🎉</div>
        </div>
      )}
    </div>
  );
};

export default ConfettiWrapper;
