const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const testRoutes = require("./routes/testRoutes");

const app = express();

// Allows our backend to accept requests from other origins like a frontend app
app.use(cors());

// Lets Express understand JSON data sent in request bodies
app.use(express.json());

// Logs request details in the terminal, which is very useful during development
app.use(morgan("dev"));

// A small health-check style route for the root URL
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to the Digital Clutter AI backend.",
  });
});

// All test-related routes will start with /api/test
app.use("/api/test", testRoutes);

module.exports = app;
