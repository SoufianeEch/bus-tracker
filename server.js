const http = require("http");
const fs = require("fs/promises");
const path = require("path");

// constents ---
const PORT = 3000;

const allowedRoutes = {
  "/": "index.html",
};

const mimeType = {
  ".html": "text/html",
  ".css": "text/css",
  ".bmp": "image/bmp"
};

// helper function ---

// middlewares ---
function sendResponce(res, statusCode, type, data) {
  res.writeHead(statusCode, { "content-type": type });
  res.end(data);
}

// server ---
http
  .createServer(async (req, res) => {
    if (req.method === "GET") {
      const file = allowedRoutes[req.url] || req.url.slice(1);
      const type = mimeType[path.extname(file)] || "text/plain";
      try {
        const data = await fs.readFile(path.join(__dirname, "public", file));
        sendResponce(res, 200, type, data);
      } catch (err) {
        sendResponce(res, 404, "text/plain", "404 - page not found");
      }
    }
  })
  .listen(PORT, () => console.log(`server is running on http://localhost:${PORT}`));
