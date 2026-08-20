import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { access, readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve } from "node:path";
import { spawn } from "node:child_process";

const root = resolve(new URL("..", import.meta.url).pathname);
const port = Number(process.env.PORT || 4175);
const updateEveryMs = Number(process.env.UPDATE_EVERY_MIN || 30) * 60 * 1000;

let updating = false;
let lastUpdate = null;
let lastError = "";

const server = createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://localhost:${port}`);

  if (url.pathname === "/api/update") {
    const started = runUpdate();
    response.writeHead(202, { "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ updating, started, lastUpdate, lastError }));
    return;
  }

  if (url.pathname === "/api/status") {
    response.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ updating, lastUpdate, lastError, updateEveryMinutes: updateEveryMs / 60000 }));
    return;
  }

  serveStatic(url.pathname, response).catch(() => {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
  });
});

server.listen(port, () => {
  console.log(`Kyoto utsuwa guide live server: http://localhost:${port}/`);
  console.log(`Official exhibition data refresh: every ${updateEveryMs / 60000} min`);
  runUpdate();
  setInterval(runUpdate, updateEveryMs);
});

function runUpdate() {
  if (updating) return false;
  updating = true;
  lastError = "";

  const child = spawn(process.execPath, ["scripts/update-data.mjs"], {
    cwd: root,
    stdio: "inherit",
    env: process.env
  });

  child.on("exit", (code) => {
    updating = false;
    if (code === 0) {
      lastUpdate = new Date().toISOString();
    } else {
      lastError = `update-data exited with ${code}`;
    }
  });

  child.on("error", (error) => {
    updating = false;
    lastError = error.message;
  });

  return true;
}

async function serveStatic(pathname, response) {
  const cleanPath = pathname === "/" ? "/index.html" : decodeURIComponent(pathname);
  const filePath = normalize(join(root, cleanPath));

  if (!filePath.startsWith(root)) throw new Error("Path escape");
  await access(filePath);
  const info = await stat(filePath);
  if (!info.isFile()) throw new Error("Not a file");

  response.writeHead(200, {
    "content-type": contentType(filePath),
    "cache-control": filePath.endsWith("guide.json") ? "no-store" : "no-cache"
  });
  createReadStream(filePath).pipe(response);
}

function contentType(filePath) {
  const ext = extname(filePath).toLowerCase();
  return {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".svg": "image/svg+xml"
  }[ext] || "application/octet-stream";
}
