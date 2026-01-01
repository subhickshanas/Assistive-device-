const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let obstacleDetected = false;

// API called by device (sensor)
app.post("/sensor", (req, res) => {
  const { distance } = req.body;
  obstacleDetected = distance <= 60;
  res.json({ message: "Sensor data received" });
});

// API for frontend
app.get("/status", (req, res) => {
  res.json({ obstacle: obstacleDetected });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
