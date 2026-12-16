/*
 * Featured App Status: theme.js
 *
 * Loaded in <head> without "defer", so it runs before the page paints. Dark
 * is the default, as on the Canton Foundation website. If the visitor picked
 * the white theme with the header button (status.js stores the choice), it
 * sets <html data-theme="light">. Storage can be unavailable (private
 * windows, blocked site data): the page then stays dark.
 */
(function () {
  'use strict';
  try {
    if (window.localStorage.getItem('fa-status-theme') === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  } catch (err) {
    // No storage: dark.
  }
})();
