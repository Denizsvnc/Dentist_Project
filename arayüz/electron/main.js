const { app, BrowserWindow } = require("electron");
const path = require("path");
const url = require("url");


function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      // Recommended safe defaults for Next + Electron renderer
      contextIsolation: true,
      nodeIntegration: false,
      devTools: true,
    },
  });

  // ...existing code...

    // In development or when the app is not packaged, load the Next dev server and open DevTools.
    if (process.env.NODE_ENV === "development" || !app.isPackaged) {
      win.loadURL("http://localhost:3000");
      // Open DevTools for convenience during local development/non-packaged runs
      win.webContents.once('dom-ready', () => {
        try {
          win.webContents.openDevTools({ mode: 'detach' });
        } catch (err) {
          console.warn('openDevTools failed:', err);
        }
      });
   } else {
    const fs = require("fs");
    const { dialog } = require("electron");
    const indexPath = path.join(__dirname, "../next/out/index.html");
    if (fs.existsSync(indexPath)) {
      win.loadURL(url.pathToFileURL(indexPath).toString());
    } else {
      console.warn('Exported Next files not found at', indexPath);
      dialog.showMessageBoxSync({
        type: 'warning',
        title: 'Missing build output',
        message: 'next/out/index.html not found. Run `cd next && npm run build` to generate static files or start the dev server for local testing.',
      });
      // Fallback to dev server for convenience during development
      win.loadURL('http://localhost:3000');
    }
    // If you're running the packaged app locally for testing, you may also
    // want DevTools. Uncomment the next line during local testing.
    // win.webContents.openDevTools({ mode: 'detach' });
  }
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
