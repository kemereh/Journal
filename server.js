const express = require("express");
const fs = require("fs");
const geoip = require("geoip-lite");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.redirect("/journal");
});

app.get("/journal", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/admin", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

app.get("/dashboard", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "admin.html"));
});

app.use(express.static(path.join(__dirname, "public")));

app.post("/visit", (req, res) => {
  const ip = req.headers["x-forwarded-for"]?.split(",")[0] || req.socket.remoteAddress;
  const geo = geoip.lookup(ip);

  const visitor = {
    ip,
    country: geo?.country || "Unknown",
    city: geo?.city || "Unknown",
    time: new Date().toLocaleString(),
  };

  let visitors = [];
  if (fs.existsSync(path.join(__dirname, "visitors.json"))) {
    visitors = JSON.parse(fs.readFileSync(path.join(__dirname, "visitors.json"), "utf8"));
  }

  visitors.push(visitor);
  fs.writeFileSync(path.join(__dirname, "visitors.json"), JSON.stringify(visitors, null, 2));

  res.sendStatus(200);
});

app.get("/visitors", (req, res) => {
  if (!fs.existsSync(path.join(__dirname, "visitors.json"))) {
    return res.json([]);
  }

  const visitors = JSON.parse(fs.readFileSync(path.join(__dirname, "visitors.json"), "utf8"));
  res.json(visitors);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
