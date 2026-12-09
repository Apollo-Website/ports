(function installOfflinePoki() {
  const noop = () => {};
  window.PokiSDK = {
    init: async () => {},
    setDebug: noop,
    gameLoadingStart: noop,
    gameLoadingProgress: noop,
    gameLoadingFinished: noop,
    gameplayStart: noop,
    gameplayStop: noop,
    customEvent: noop,
    captureError: noop,
    happyTime: noop,
    commercialBreak: async callback => {
      if (typeof callback === 'function') callback();
    },
    rewardedBreak: async () => false,
    getURLParam: name => new URLSearchParams(location.search).get(name)
  };
})();
