const express = require("express");
const app = express();
const PORT = 5000; // you can change this
const cors = require("cors");
app.use(cors());

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
