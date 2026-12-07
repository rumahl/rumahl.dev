import {createReadStream, promises as fs} from "node:fs";
import {createServer} from "node:http";
import path from "node:path";
import process from "node:process";
import {fileURLToPath} from "node:url";

const HOST = "127.0.0.1";
const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const requestedPort = Number.parseInt(process.argv[2] ?? process.env.PORT ?? "4300", 10);
const START_PORT = Number.isInteger(requestedPort) && requestedPort > 0 ? requestedPort : 4300;
const MAX_ATTEMPTS = 20;

const MIME = new Map([
  [".html", "text/html; charset=utf-8"],
  [".css", "text/css; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".svg", "image/svg+xml"],
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".avif", "image/avif"],
  [".gif", "image/gif"],
  [".ico", "image/x-icon"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".txt", "text/plain; charset=utf-8"],
  [".xml", "application/xml; charset=utf-8"],
  [".map", "application/json; charset=utf-8"],
]);

function contentType(file) {
  return MIME.get(path.extname(file).toLowerCase()) ?? "application/octet-stream";
}

function send(res, status, body, type = "text/plain; charset=utf-8", head = false) {
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
  });
  if (head) {
    res.end();
    return;
  }
  res.end(body);
}

async function resolveRequest(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes("\0")) return null;
  const relative = decoded.replace(/^\/+/, "");
  const segments = relative.split("/").filter(Boolean);
  if (segments.some((segment) => segment.startsWith("."))) return null;
  const absolute = path.resolve(ROOT, relative);
  const inside = path.relative(ROOT, absolute);
  if (inside.startsWith("..") || path.isAbsolute(inside)) return null;
  return {absolute, segments, trailingSlash: decoded.endsWith("/")};
}

async function serve(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    send(res, 405, "Method not allowed", "text/plain; charset=utf-8", req.method === "HEAD");
    return;
  }
  const url = new URL(req.url ?? "/", `http://${HOST}`);
  if (url.pathname === "/") {
    const file = path.join(ROOT, "index.html");
    res.writeHead(200, {"Content-Type": contentType(file), "Cache-Control": "no-store"});
    if (req.method === "HEAD") {
      res.end();
    } else {
      const stream = createReadStream(file);
      stream.on("error", () => res.destroy());
      stream.pipe(res);
    }
    return;
  }
  const request = await resolveRequest(url.pathname);
  if (!request) {
    send(res, 404, "Not found", "text/plain; charset=utf-8", req.method === "HEAD");
    return;
  }
  let file = request.absolute;
  try {
    const stat = await fs.stat(file);
    if (stat.isDirectory()) {
      if (!request.trailingSlash) {
        res.writeHead(301, {Location: `${url.pathname}/`, "Cache-Control": "no-store"});
        res.end();
        return;
      }
      file = path.join(file, "index.html");
      await fs.access(file);
    } else if (!stat.isFile()) {
      throw new Error("not a file");
    }
  } catch {
    const notFound = path.join(ROOT, "404.html");
    try {
      const body = await fs.readFile(notFound);
      res.writeHead(404, {"Content-Type": contentType(notFound), "Cache-Control": "no-store"});
      if (req.method === "HEAD") res.end();
      else res.end(body);
    } catch {
      send(res, 404, "Not found", "text/plain; charset=utf-8", req.method === "HEAD");
    }
    return;
  }
  res.writeHead(200, {"Content-Type": contentType(file), "Cache-Control": "no-store"});
  if (req.method === "HEAD") {
    res.end();
  } else {
    const stream = createReadStream(file);
    stream.on("error", () => res.destroy());
    stream.pipe(res);
  }
}

async function listen(port) {
  const server = createServer((req, res) => {
    serve(req, res).catch(() => {
      if (!res.headersSent) send(res, 500, "Preview server error");
      else res.destroy();
    });
  });
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(port, HOST, () => {
      server.off("error", reject);
      resolve();
    });
  });
  return server;
}

let server;
let port = START_PORT;
for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1, port += 1) {
  try {
    server = await listen(port);
    break;
  } catch (error) {
    if (error?.code !== "EADDRINUSE") throw error;
  }
}

if (!server) {
  console.error(`Preview: no free port between ${START_PORT} and ${START_PORT + MAX_ATTEMPTS - 1}.`);
  process.exit(1);
}

console.log(`Preview: http://${HOST}:${port}/`);
console.log(`Serving ${ROOT}`);

const close = () => {
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1000).unref();
};
process.on("SIGINT", close);
process.on("SIGTERM", close);
