/**
 * Returns local calendar date in YYYY-MM-DD format without UTC timezone shift.
 */
export const getLocalISODate = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Parses a YYYY-MM-DD string as a local Date object.
 */
export const parseLocalISODate = (isoString) => {
  if (!isoString || typeof isoString !== 'string') return null;
  const parts = isoString.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
  const [year, month, day] = parts;
  const parsed = new Date(year, month - 1, day);
  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }
  return parsed;
};

/**
 * Formats YYYY-MM-DD into a human-friendly booking display string (e.g. "Tue, 01 Dec 2026").
 */
export const formatBookingDate = (isoString) => {
  const parsed = parseLocalISODate(isoString);
  if (!parsed) return isoString || '';
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};
