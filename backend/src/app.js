const express = require("express");

const authRoutes = require("./routes/authRoutes");
const teamRoutes = require("./routes/teamRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to Sprintly API 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/team", teamRoutes);

module.exports = app;