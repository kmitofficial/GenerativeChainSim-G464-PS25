const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// Routes
const simulateRoutes = require("./routes/simulate");
const historyRoutes = require("./routes/history");

app.use("/api/simulate", simulateRoutes);
app.use("/api/history", historyRoutes);

// DB connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ MongoDB connected at", process.env.MONGO_URI))
  .catch(err => console.error("❌ DB Error:", err.message));

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
