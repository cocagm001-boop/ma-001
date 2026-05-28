window.MINI_ARROWS_CONFIG = {
  game: {
    title: "Mini Arrows",
    version: "1.0.0",
    saveKey: "mini_arrows_save",
  },

  ads: {
    enabled: false,
    cooldownTimer: 50000,
    firstAdDelay: 0,
    gameplayAdTimer: 50000,
    afkTimer: 0,
    test: false,
    autoAdSuccessful: true,
    enableTriggerPoints: true,
    gameplayAdsLevel: "non_interrupting",
    regularCooldownGameplayAds: true,
  },

  rewardedAds: {
    active: false,
    test: false,
    cooldown: 0,
  },

  sdk: {
    target: "none",
    yandexScriptUrl: "/sdk.js",
    yandexLeaderboardName: "main",
    noopRewardedDelayMs: 0,
    noopRewardedResult: false,
  },

  events: {
    local: true,
    customId: null,
  },
};
