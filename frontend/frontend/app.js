const express = require("express");
const path = require("path");
const axios = require("axios");

const app = express();

// 🔥 IMPORTANT (Docker service name)
const BACKEND_URL = process.env.BACKEND_URL || "http://backend:8000";

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set template engine (EJS recommended)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "templates"));

// Home route
app.get("/", (req, res) => {
  const date = new Date().toLocaleDateString("en-US", { weekday: "long" });
  res.render("index", { day_of_week: date, error: null });
});

// Submit route
app.post("/submit", async (req, res) => {
  try {
    const formData = req.body;

    if (formData.password !== formData.confirm_password) {
      return res.render("index", {
        error: "Passwords do not match",
        day_of_week: new Date().toLocaleDateString("en-US", {
          weekday: "long",
        }),
      });
    }

    await axios.post(`${BACKEND_URL}/submit`, formData);

    res.render("success");
  } catch (err) {
    res.render("index", {
      error: err.message,
      day_of_week: new Date().toLocaleDateString("en-US", {
        weekday: "long",
      }),
    });
  }
});

// Start server
app.listen(9000, "0.0.0.0", () => {
  console.log("Frontend running on port 9000");
});
