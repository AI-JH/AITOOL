const { app, BrowserWindow, ipcMain, shell } = require("electron");
const path = require("path");
const fs = require("fs");
const initSqlJs = require("sql.js");

let db;
let dbPath;
let dbReady;

async function initDatabase() {
  const SQL = await initSqlJs({
    locateFile: (file) => {
      const wasmPath = require.resolve("sql.js/dist/sql-wasm.wasm");
      return path.join(path.dirname(wasmPath), file);
    }
  });
  dbPath = path.join(app.getPath("userData"), "ai-tools.sqlite");
  if (fs.existsSync(dbPath)) {
    const data = fs.readFileSync(dbPath);
    db = new SQL.Database(new Uint8Array(data));
  } else {
    db = new SQL.Database();
  }
  db.run(
    `CREATE TABLE IF NOT EXISTS tools (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      name_zh TEXT,
      url TEXT NOT NULL,
      desc TEXT,
      desc_zh TEXT,
      category TEXT,
      tags_json TEXT,
      icon_data TEXT,
      is_hot INTEGER DEFAULT 0
    )`
  );
}

function ensureDb() {
  if (!dbReady) {
    dbReady = initDatabase();
  }
  return dbReady;
}

function persistDb() {
  if (!db || !dbPath) return;
  const data = db.export();
  fs.writeFileSync(dbPath, Buffer.from(data));
}

function loadSeedTools() {
  const filePath = path.join(__dirname, "tools.json");
  try {
    const raw = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);
    if (Array.isArray(data.tools)) {
      return data.tools;
    }
  } catch (err) {
    return [];
  }
  return [];
}

function loadDbTools() {
  if (!db) return [];
  const stmt = db.prepare("SELECT * FROM tools ORDER BY id DESC");
  const rows = [];
  while (stmt.step()) {
    const row = stmt.getAsObject();
    let tags = [];
    try {
      tags = row.tags_json ? JSON.parse(row.tags_json) : [];
    } catch (err) {
      tags = [];
    }
    rows.push({
      id: row.id,
      name: row.name,
      name_zh: row.name_zh || undefined,
      url: row.url,
      desc: row.desc || "",
      desc_zh: row.desc_zh || "",
      category: row.category || "",
      tags,
      icon_data: row.icon_data || "",
      is_hot: !!row.is_hot
    });
  }
  stmt.free();
  return rows;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 980,
    height: 640,
    minWidth: 860,
    minHeight: 560,
    backgroundColor: "#e9eef5",
    titleBarStyle: "hiddenInset",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.loadFile("index.html");
}

app.whenReady().then(() => {
  dbReady = initDatabase();
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

ipcMain.handle("tools:get", () => {
  return ensureDb().then(() => {
    const seedTools = loadSeedTools();
    const dbTools = loadDbTools();
    return [...seedTools, ...dbTools];
  });
});

ipcMain.handle("tools:add", (_event, tool) => {
  if (!tool || !tool.name || !tool.url) return { ok: false };
  return ensureDb().then(() => {
    const stmt = db.prepare(
      `INSERT INTO tools
        (name, name_zh, url, desc, desc_zh, category, tags_json, icon_data, is_hot)
       VALUES
        (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    stmt.run([
      tool.name,
      tool.name_zh || null,
      tool.url,
      tool.desc || "",
      tool.desc_zh || "",
      tool.category || "",
      JSON.stringify(tool.tags || []),
      tool.icon_data || "",
      tool.is_hot ? 1 : 0
    ]);
    stmt.free();
    persistDb();
    return { ok: true };
  });
});

ipcMain.handle("tools:open", (_event, url) => {
  if (typeof url !== "string" || !url.startsWith("http")) return { ok: false };
  return shell.openExternal(url).then(
    () => ({ ok: true }),
    () => ({ ok: false })
  );
});
