/**
 * Electron main process for STAR-Tech: Galaxy Infiltrators.
 * Loads the Vite production build from dist/ (or desktop-export/ as fallback).
 */
const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("node:path");
const fs = require("node:fs");

const isDev = !app.isPackaged && process.env.STARTECH_DEV === "1";

function gameRoot() {
  // Packaged: resources/app.asar or resources/app next to electron
  if (app.isPackaged) {
    return path.join(process.resourcesPath, "game");
  }
  const dist = path.join(__dirname, "..", "dist");
  if (fs.existsSync(path.join(dist, "index.html"))) return dist;
  const desktop = path.join(__dirname, "..", "desktop-export");
  if (fs.existsSync(path.join(desktop, "index.html"))) return desktop;
  return dist;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 960,
    minHeight: 540,
    backgroundColor: "#07090c",
    title: "STAR-Tech: Galaxy Infiltrators",
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      // Game uses WebGL / pointer lock / audio
      webSecurity: true,
    },
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });

  if (isDev) {
    win.loadURL(process.env.STARTECH_DEV_URL || "http://127.0.0.1:45173");
    win.webContents.openDevTools({ mode: "detach" });
  } else {
    const root = gameRoot();
    const index = path.join(root, "index.html");
    win.loadFile(index);
  }

  ipcMain.handle("desktop:quit", () => {
    app.quit();
    return { ok: true };
  });

  ipcMain.handle("desktop:toggleFullscreen", () => {
    win.setFullScreen(!win.isFullScreen());
    return { ok: true, fullscreen: win.isFullScreen() };
  });

  win.webContents.on("before-input-event", (_event, input) => {
    if (input.type === "keyDown" && input.key === "F11") {
      win.setFullScreen(!win.isFullScreen());
    }
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
