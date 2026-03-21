const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const routes = require("./routes");
const { notFoundHandler, errorHandler } = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Digital Clutter AI backend is running.",
    docs: "/api",
  });
});

app.get("/api", (req, res) => {
  res.json({
    success: true,
    message: "API index for Digital Clutter AI.",
    modules: [
      "auth",
      "dashboard",
      "files",
      "search",
      "notifications",
      "analytics",
      "profile",
      "settings",
      "support",
      "public",
    ],
  });
});

app.use("/api", routes);
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
