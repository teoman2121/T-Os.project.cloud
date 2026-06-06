const http = require("http");
const fs = require("fs");
const path = require("path");

const root = process.cwd();
const port = Number(process.env.PORT || 4173);
const host = "127.0.0.1";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8"
};

const server = http.createServer((request, response) => {
  try {
    const requestUrl = new URL(request.url, `http://${host}`);
    let file = decodeURIComponent(requestUrl.pathname);
    if (file === "/") file = "/index.html";
    const fullPath = path.normalize(path.join(root, file));
    if (!fullPath.startsWith(root)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }
    fs.readFile(fullPath, (error, data) => {
      if (error) {
        response.writeHead(404);
        response.end("Not found");
        return;
      }
      response.writeHead(200, {
        "Content-Type": types[path.extname(fullPath)] || "application/octet-stream"
      });
      response.end(data);
    });
  } catch (error) {
    response.writeHead(500);
    response.end("Beta server error");
  }
});

server.listen(port, host, () => {
  console.log(`T-Security beta server ready at http://${host}:${port}`);
});
