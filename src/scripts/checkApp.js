require("dotenv").config();

const app = require("../app");

if (!app) {
  console.error("App failed to load.");
  process.exit(1);
}

console.log("App loaded successfully.");
