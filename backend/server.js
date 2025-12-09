// backend/server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
const app = express();

// DB connect
connectDB();

// Middlewares
app.use(express.json());

// CORS: frontend Vite (5173) se allow karo
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Routes
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/clients", require("./routes/clientRoutes"));
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/subscribers", require("./routes/subscriberRoutes"));

app.get("/", (req, res) => {
  res.send("RealTrust API is running");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
