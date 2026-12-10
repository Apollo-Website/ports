(() => {
  const report = (type, details = {}) => {
    const id = document.documentElement.dataset.game;
    if (parent !== window) parent.postMessage({ type, id, ...details }, location.origin);
    if (type === 'player:port-error') {
      const status = document.getElementById('port-error');
      if (status) {
        status.textContent = details.message;
        status.hidden = false;
      }
    }
  };

  window.apolloPort = {
    ready: () => report('player:port-ready'),
    fail: error => report('player:port-error', { message: error?.message || String(error) })
  };

  const base = new URL('.', document.currentScript.src);
  const fetchAsset = window.fetch.bind(window);
  let manifest;
  let downloaded = 0;
  let total = 0;
  const downloadedParts = new Set();

  function loadManifest() {
    manifest ??= fetchAsset(new URL('payloads.json', base)).then(async response => {
      if (!response.ok) throw new Error('Could not load the game asset list.');
      const payloads = await response.json();
      for (const { bytes, parts } of Object.values(payloads)) {
        if (!Number.isSafeInteger(bytes) || bytes <= 0 || !Array.isArray(parts) || !parts.length) throw new Error('Invalid game asset list.');
        for (const part of parts) {
          if (!/^payloads\/[a-z.]+\.gz\.part\d{3}$/.test(part.path) || !Number.isSafeInteger(part.bytes) || part.bytes <= 0 || part.bytes > 20_000_000 || !/^[a-f0-9]{64}$/.test(part.sha256)) throw new Error('Invalid game asset part.');
          total += part.bytes;
        }
      }
      return payloads;
    });
    return manifest;
  }

  async function readPart(part, signal) {
    for (let attempt = 0; attempt < 3; attempt++) {
      signal.throwIfAborted();
      try {
        const timeout = AbortSignal.timeout(60_000);
        const response = await fetchAsset(new URL(part.path, base), { signal: AbortSignal.any([signal, timeout]), cache: attempt ? 'reload' : 'default' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const bytes = await response.arrayBuffer();
        if (bytes.byteLength !== part.bytes) throw new Error('Incomplete download');
        const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
        if (Array.from(hash, byte => byte.toString(16).padStart(2, '0')).join('') !== part.sha256) throw new Error('Invalid checksum');
        if (!downloadedParts.has(part.path)) {
          downloadedParts.add(part.path);
          downloaded += bytes.byteLength;
          report('player:port-progress', { percent: 100 * downloaded / total });
        }
        return new Uint8Array(bytes);
      } catch (error) {
        if (attempt === 2) throw new Error('Could not download ' + part.path.split('/').pop() + ': ' + error.message);
      }
    }
  }

  function streamPayload({ bytes: size, parts }, requestSignal) {
    let cursor = 0;
    let count = 0;
    let nextPart;
    const transfer = new AbortController();
    const signal = requestSignal ? AbortSignal.any([transfer.signal, requestSignal]) : transfer.signal;
    const readNext = () => readPart(parts[cursor++], signal).then(bytes => ({ bytes }), error => ({ error }));
    const input = new ReadableStream({
      async pull(controller) {
        if (!nextPart && cursor === parts.length) {
          controller.close();
          return;
        }
        const part = nextPart || readNext();
        nextPart = cursor < parts.length ? readNext() : undefined;
        const { bytes, error } = await part;
        signal.throwIfAborted();
        if (error) {
          transfer.abort(error);
          throw error;
        }
        controller.enqueue(bytes);
      },
      cancel(reason) {
        transfer.abort(reason);
      }
    });
    return input.pipeThrough(new DecompressionStream('gzip')).pipeThrough(new TransformStream({
      transform(chunk, controller) {
        count += chunk.byteLength;
        if (count > size) throw new Error('Game asset exceeds its expected size.');
        controller.enqueue(chunk);
      },
      flush() {
        if (count !== size) throw new Error('Incomplete game asset.');
      }
    }));
  }

  window.fetch = async (input, options) => {
    const url = new URL(input instanceof Request ? input.url : input, document.baseURI);
    const name = url.pathname.slice(base.pathname.length);
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname) || !/^(?:index|app)\.(?:wasm|data)$/.test(name)) return fetchAsset(input, options);
    try {
      const payload = (await loadManifest())[name];
      if (!payload) throw new Error('Missing game asset: ' + name);
      const signal = options?.signal || (input instanceof Request ? input.signal : undefined);
      return new Response(streamPayload(payload, signal), {
        headers: { 'Content-Type': name.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream', 'Content-Length': String(payload.bytes) }
      });
    } catch (error) {
      window.apolloPort.fail(error);
      throw error;
    }
  };
})();
