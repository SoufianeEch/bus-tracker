const http = require("http");
const fs = require("fs/promises");
const path = require("path");
const https = require("https"); // for CTA API HTTPS requests

const PORT = 3000;

// --- routes for static files ---
const allowedRoutes = {
  "/": "index.html",
};

// --- mime types ---
const mimeType = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".bmp": "image/bmp"
};

// --- helper to send response ---
function sendResponse(res, statusCode, type, data) {
  res.writeHead(statusCode, { "Content-Type": type });
  res.end(data);
}

// --- create server ---
http.createServer(async (req, res) => {
  if (req.method === "GET") {

    // --- API proxy for CTA ---
    if (req.url.startsWith("/api/vehicles")) {
      const url = "http://www.ctabustracker.com/bustime/api/v2/getvehicles?key=yRem67V8H9t5E2Hqq5Z3GTMAN&rt=22&format=json";
      const lib = url.startsWith("https") ? require("https") : require("http");

      lib.get(url, apiRes => {
        let data = "";

        apiRes.on("data", chunk => data += chunk);
        apiRes.on("end", () => {
          res.writeHead(200, {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*" // fixes CORS
          });
          res.end(data);
        });
      }).on("error", err => {
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Error: " + err.message);
      });

      return; // stop further handling
    }

    // --- static file handling ---
    const file = allowedRoutes[req.url] || req.url.slice(1);
    const type = mimeType[path.extname(file)] || "text/plain";

    try {
      const data = await fs.readFile(path.join(__dirname, "public", file));
      sendResponse(res, 200, type, data);
    } catch (err) {
      sendResponse(res, 404, "text/plain", "404 - page not found");
    }

  } else {
    // only GET supported
    sendResponse(res, 405, "text/plain", "Method Not Allowed");
  }
}).listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
