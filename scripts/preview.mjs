import { createReadStream, existsSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const outputDirectory = resolve(fileURLToPath(new URL("../out/", import.meta.url)));
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 3000);
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

if (!existsSync(join(outputDirectory, "index.html"))) {
  console.error("No static build found. Run npm run build before npm start.");
  process.exit(1);
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }

  let url;
  let filePath;
  try {
    url = new URL(request.url || "/", "http://localhost");
    filePath = resolve(outputDirectory, "." + decodeURIComponent(url.pathname));
    if (filePath.includes("\0")) throw new Error("Invalid path");
  } catch {
    response.writeHead(400);
    response.end("Bad request");
    return;
  }

  if (filePath !== outputDirectory && !filePath.startsWith(outputDirectory + sep)) {
    response.writeHead(403);
    response.end("Forbidden");
    return;
  }

  let status = 200;
  let file;
  try {
    file = await stat(filePath);
    if (file.isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(308, { Location: url.pathname + "/" + url.search });
        response.end();
        return;
      }
      filePath = join(filePath, "index.html");
      file = await stat(filePath);
    }
    if (!file.isFile()) throw new Error("Not a file");
  } catch {
    status = 404;
    filePath = join(outputDirectory, "404.html");
    try {
      file = await stat(filePath);
    } catch {
      response.writeHead(404);
      response.end("Not found");
      return;
    }
  }

  response.writeHead(status, {
    "Content-Type": contentTypes[extname(filePath)] || "application/octet-stream",
    "Content-Length": file.size,
    "Cache-Control": "no-cache",
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(filePath).on("error", () => response.destroy()).pipe(response);
});

server.on("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => {
  console.log(`Portfolio preview: http://${host}:${port}`);
});
