/**
 * @typedef {Object} ConfettiConfig
 * @property {number} [particleCount] - Number of particles (default: 100)
 * @property {number} [duration] - Animation duration in ms (default: 3000)
 */

/**
 * @typedef {Object} ConfettiContextType
 * @property {(config?: ConfettiConfig) => Promise<void>} triggerConfetti - Trigger confetti animation
 * @property {boolean} isAnimating - Animation is currently playing
 * @property {() => void} stopConfetti - Stop confetti animation
 */

export {};
