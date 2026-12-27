const { app, BrowserWindow, Menu, shell, globalShortcut } = require("electron");
const URL_ = "https://pexiltv.xyz/app/1";
if (!app.requestSingleInstanceLock()) app.quit();
let win;
function create() {
  win = new BrowserWindow({ width: 1366, height: 820, minWidth: 900, minHeight: 560, backgroundColor: "#0b0b0f", title: "Pexil Panel TV", autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true } });
  Menu.setApplicationMenu(null);
  // Windows / macOS: screenshots, screen recording and screen sharing capture a black window
  win.setContentProtection(true);
  win.loadURL(URL_);
  win.webContents.on("did-fail-load", () => win.loadFile("offline.html"));
  win.webContents.setWindowOpenHandler(({ url }) => { if (!url.startsWith("https://pexiltv.xyz")) shell.openExternal(url); return { action: "deny" }; });
  win.webContents.on("before-input-event", (_e, i) => { if (i.type === "keyDown" && i.key === "F11") win.setFullScreen(!win.isFullScreen()); });
}
app.on("second-instance", () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(create);
app.on("window-all-closed", () => { globalShortcut.unregisterAll(); app.quit(); });
