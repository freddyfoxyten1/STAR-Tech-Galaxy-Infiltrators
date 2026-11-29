/**
 * Preload bridge matching Tesana desktop expectations (window.__TESANA_DESKTOP__).
 * Keeps contextIsolation on; exposes only safe desktop helpers.
 */
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("__TESANA_DESKTOP__", {
  facts: {
    platform: process.platform,
    steamAppId: null,
  },
  steam: {
    available: false,
    playerName: null,
    unlockAchievement: async () => ({ ok: false, reason: "no_steam" }),
    isUnlocked: async () => false,
    player: async () => null,
    cloudRead: async () => ({ ok: false, reason: "no_steam" }),
    cloudWrite: async () => ({ ok: false, reason: "no_steam" }),
  },
  message: null,
  quit: () => ipcRenderer.invoke("desktop:quit"),
  toggleFullscreen: () => ipcRenderer.invoke("desktop:toggleFullscreen"),
  booted: () => {},
});
