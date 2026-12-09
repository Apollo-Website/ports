(function installKnifeHitPlatform() {
  const scoreKey = 'apollo:knife-hit:best-score';
  const readScore = () => Math.max(0, Number(localStorage.getItem(scoreKey)) || 0);
  const api = {
    startSession: async () => {},
    startGame: async () => {},
    endGame: async () => {},
    getScores: async () => [{ value: readScore() }],
    postScore: async (_key, value) => {
      if (Number.isFinite(Number(value))) localStorage.setItem(scoreKey, String(Math.max(readScore(), Number(value))));
    },
    showDialog: async () => {
      if (document.getElementById('apollo-knife-hit-score')) return;
      const dialog = document.createElement('dialog');
      dialog.id = 'apollo-knife-hit-score';
      dialog.style.cssText = 'margin:auto;padding:24px;background:#103e47;color:white;border:2px solid #19c45a;border-radius:12px;font:18px sans-serif;text-align:center';
      const text = document.createElement('p');
      text.textContent = `Best score on this device: ${readScore()}`;
      const close = document.createElement('button');
      close.textContent = 'Close';
      close.addEventListener('click', () => dialog.close());
      dialog.addEventListener('close', () => dialog.remove(), { once: true });
      dialog.append(text, close);
      document.body.append(dialog);
      dialog.showModal();
    }
  };
  window.SWAGAPI = {
    getInstance: () => api,
    showBrandingAnimation: (_container, callback) => queueMicrotask(() => callback?.())
  };
})();
