(() => {
  const id = document.documentElement.dataset.game;
  if (!id || window.apolloPort) return;
  const unityTelemetry = input => {
    try {
      const url = new URL(input instanceof Request ? input.url : input, document.baseURI);
      return url.hostname.endsWith('.cloud.unity3d.com') || url.hostname === 'stats.unity3d.com';
    } catch {
      return false;
    }
  };
  const fetchAsset = window.fetch.bind(window);
  window.fetch = (input, options) => unityTelemetry(input) ? Promise.resolve(new Response(null, { status: 204 })) : fetchAsset(input, options);
  const openRequest = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url, ...options) {
    if (unityTelemetry(url)) return openRequest.call(this, 'GET', 'data:application/json,%7B%7D', ...options);
    return openRequest.call(this, method, url, ...options);
  };
  let resolved = false;
  let previousPercent = -1;
  const send = (type, details = {}) => {
    if (parent !== window) parent.postMessage({ type, id, ...details }, location.origin);
  };
  window.apolloPort = {
    progress(value) {
      const percent = Math.max(0, Math.min(100, Math.round(value)));
      if (resolved || !Number.isFinite(percent) || percent === previousPercent) return;
      previousPercent = percent;
      send('player:port-progress', { percent });
    },
    ready() {
      if (resolved) return;
      resolved = true;
      send('player:port-ready');
    },
    fail(error) {
      if (resolved) return;
      resolved = true;
      const message = typeof error === 'string' ? error : error?.message;
      send('player:port-error', { message: message || 'The game could not start.' });
    }
  };
  addEventListener('error', event => window.apolloPort.fail(event.error || event.message));
  addEventListener('unhandledrejection', event => window.apolloPort.fail(event.reason));
})();
