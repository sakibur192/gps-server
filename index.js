const net = require("net");
const express = require("express");
const { Server } = require("socket.io");
const http = require("http");

const TCP_PORT = 5000;
const HTTP_PORT = 3000;

// --- Web Dashboard ---
const app = express();
const serverHttp = http.createServer(app);
const io = new Server(serverHttp);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

serverHttp.listen(HTTP_PORT, () => {
  console.log("🌍 Web Dashboard: http://localhost:" + HTTP_PORT);
});

// --- TCP Server for GPS Tracker ---
const tcpServer = net.createServer((socket) => {
  console.log("✅ Tracker connected:", socket.remoteAddress);

  socket.on("data", (data) => {
    console.log("📩 RAW HEX:", data.toString("hex"));

    // Send raw data to dashboard (we will decode later)
    io.emit("gps", data.toString("hex"));
  });

  socket.on("close", () => {
    console.log("🔌 Tracker disconnected");
  });
});

tcpServer.listen(TCP_PORT, () => {
  console.log(`🚀 TCP Server running on port ${TCP_PORT}`);
});
