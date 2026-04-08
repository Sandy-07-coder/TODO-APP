/**
 * @typedef {Object} ApiResponse
 * @template T
 * @property {T} data - Response data
 * @property {Error | null} error - Error object if any
 */

/**
 * @typedef {Object} ApiError
 * @property {string} message - Error message
 * @property {string} code - Error code
 * @property {number} [status] - HTTP status code
 */

export {};
