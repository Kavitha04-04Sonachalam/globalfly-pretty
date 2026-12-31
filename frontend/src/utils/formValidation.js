import { isValidPhoneNumber } from 'libphonenumber-js';

export const EMAIL_REGEX = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
export const ALLOWED_RESUME_EXTENSIONS = ['pdf', 'doc', 'docx'];
export const MAX_RESUME_BYTES = 10 * 1024 * 1024; // 10 MB

/**
 * Validate a required full name (trimmed, 2–150 characters).
 */
export const validateFullName = (value) => {
  const cleaned = (value || '').trim();
  if (!cleaned) return 'Full name is required.';
  if (cleaned.length < 2) return 'Full name must be at least 2 characters.';
  if (cleaned.length > 150) return 'Full name must not exceed 150 characters.';
  return true;
};

/**
 * Validate a required non-empty text field after trimming.
 */
export const validateRequiredText = (label, minLen = 1, maxLen = 500) => (value) => {
  const cleaned = (value || '').trim();
  if (!cleaned) return `${label} is required.`;
  if (cleaned.length < minLen) return `${label} must be at least ${minLen} characters.`;
  if (cleaned.length > maxLen) return `${label} must not exceed ${maxLen} characters.`;
  return true;
};

/**
 * Validate an email address after trimming.
 */
export const validateEmail = (value) => {
  const cleaned = (value || '').trim();
  if (!cleaned) return 'Email address is required.';
  if (!EMAIL_REGEX.test(cleaned)) return 'Please enter a valid email address.';
  return true;
};

/**
 * Validate an international phone number (E.164 or formatted with country code)
 * using libphonenumber-js.
 */
export const validatePhoneNumber = (value, { required = true } = {}) => {
  const cleaned = (value || '').trim();
  if (!cleaned) {
    return required ? 'Phone number is required.' : true;
  }
  if (!isValidPhoneNumber(cleaned)) {
    return 'Please enter a valid international phone number for the selected country.';
  }
  return true;
};

/**
 * Validate an uploaded resume file (type and size).
 */
export const validateResumeFile = (fileList, { required = false } = {}) => {
  const file = fileList?.[0];
  if (!file) {
    return required ? 'Please upload your CV / resume (PDF, DOC, or DOCX).' : true;
  }
  const ext = (file.name || '').split('.').pop()?.toLowerCase();
  if (!ext || !ALLOWED_RESUME_EXTENSIONS.includes(ext)) {
    return `Invalid file type ".${ext || 'unknown'}". Only PDF, DOC, and DOCX files are accepted.`;
  }
  if (file.size > MAX_RESUME_BYTES) {
    return 'Resume file must not exceed 10 MB.';
  }
  return true;
};

/**
 * Validate date of birth (must be a real past date, age 16–100).
 */
export const validateDateOfBirth = (value) => {
  const raw = (value || '').trim();
  if (!raw) return 'Date of birth is required.';
  const dob = new Date(`${raw}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return 'Please enter a valid date of birth.';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (dob > today) return 'Date of birth cannot be in the future.';
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) age -= 1;
  if (age < 16) return 'Applicants must be at least 16 years old.';
  if (age > 100) return 'Please enter a valid date of birth.';
  return true;
};

/**
 * Convert an Axios/API error into a clean, user-friendly message.
 */
export const formatSubmissionError = (err) => {
  const status = err?.response?.status;
  const detail = err?.response?.data?.detail;

  if (status === 409) {
    return detail || 'You have already submitted an application for this position using this email address.';
  }
  if (status === 429) {
    return detail || 'Your submission was already received. Please wait a moment before submitting again.';
  }
  if (status === 400 || status === 422) {
    if (typeof detail === 'string') return detail;
    if (Array.isArray(detail) && detail.length > 0) {
      return detail.map((d) => d?.msg || JSON.stringify(d)).join(' ');
    }
    return 'Please review your details and correct any invalid fields.';
  }
  if (!err?.response) {
    return 'Unable to reach the server right now. Please check your internet connection and try again.';
  }
  return `Submission failed (Error ${status}). Please try again in a moment.`;
};
