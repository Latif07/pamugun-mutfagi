// Keeps the game on the device so it opens without a connection. Only on the real web address:
// opened from a file or inside a preview there is nothing to install.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
