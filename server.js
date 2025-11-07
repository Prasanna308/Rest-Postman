// server.js
const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// GET request
app.get("/hello", (req, res) => {
  res.status(200).send("Hello from GET request!");
});

// POST request
app.post("/hello", (req, res) => {
  const { name } = req.body;
  if (!name) {
    // 400 Bad Request
    return res.status(400).json({ error: "Name is required" });
  }
  // 201 Created
  res.status(201).json({ message: `Hello, ${name}!` });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
