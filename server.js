const express = require("express");
const fetch = require("node-fetch");

const app = express();
const PORT = 3000;
const API_KEY = "yRem67V8H9t5E2Hqq5Z3GTMAN";
const url = `http://www.ctabustracker.com/bustime/api/v2/getvehicles?key=${API_KEY}&rt=22&format=json`;

// add CORS middleware to all routes
app.use(enableCORS)
// serve static files ---
app.use(express.static("public"));

app.get("/api/buses", async (req, res) => {
  try {
    const responce = await fetch(url);
    const data = await responce.json();

    // send json data back to the front
    res.json(data)
  } catch (err) {
    console.log(err);
  }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`))

// middleware ---
function enableCORS(req, res, next) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next()
}
