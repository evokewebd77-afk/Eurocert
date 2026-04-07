/**
 * Opens Gmail web compose in a new tab (To + Cc). User must be signed into Google in the browser.
 */
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?${new URLSearchParams({
  view: 'cm',
  fs: '1',
  to: 'info@eurocert.in',
  cc: 'kkarvounakis@eurocert.gr',
})}`;
