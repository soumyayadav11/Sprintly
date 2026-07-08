const express = require("express");
const projectRoutes = require("./routes/projectRoutes");
const authRoutes = require("./routes/authRoutes");
const teamRoutes = require("./routes/teamRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to Sprintly API 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/project", projectRoutes);

module.exports = app;