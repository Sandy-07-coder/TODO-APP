import { VALIDATION_RULES } from '@/constants/validation.constants';

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid email
 */
export const validateEmail = (email) => {
  return VALIDATION_RULES.EMAIL_REGEX.test(email);
};

/**
 * Validate password strength
 * @param {string} password - Password to validate
 * @returns {boolean} True if password meets minimum requirements
 */
export const validatePassword = (password) => {
  return password && password.length >= 8;
};

/**
 * Validate task title
 * @param {string} title - Task title to validate
 * @returns {boolean} True if valid title
 */
export const validateTaskTitle = (title) => {
  return (
    title &&
    title.trim().length > 0 &&
    title.length <= VALIDATION_RULES.TASK_TITLE_MAX_LENGTH
  );
};

/**
 * Validate task description
 * @param {string} description - Task description to validate
 * @returns {boolean} True if valid description
 */
export const validateTaskDescription = (description) => {
  return (
    !description || description.length <= VALIDATION_RULES.TASK_DESCRIPTION_MAX_LENGTH
  );
};

/**
 * Validate date format (ISO 8601)
 * @param {string} dateString - Date string to validate
 * @returns {boolean} True if valid date
 */
export const validateDate = (dateString) => {
  if (!dateString) return true;
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};
