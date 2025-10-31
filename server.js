// server.js
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const usersRouter = require("./routes/users");

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON

// Connect to MongoDB
const MONGO = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/restdb";
mongoose.connect(MONGO, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => {
  console.error("MongoDB connection error:", err.message);
  process.exit(1);
});

// Routes
app.get("/", (req, res) => res.send("REST API with MongoDB & Mongoose is running"));
app.use("/api/users", require("./routes/users"));


// Global error handler (simple)
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Internal server error" });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`🚀 Server listening on http://localhost:${port}`));
