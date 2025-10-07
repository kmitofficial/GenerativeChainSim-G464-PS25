const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/kpis", require("./routes/kpiRoutes"));
app.use("/api/sustainability", require("./routes/sustainRoutes"));
app.use("/api/mock-orders", require("./routes/orders"));
app.use('/api/ops', require('./routes/opsRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));


const errorHandler = require("./middleware/errorHandler");
app.use(errorHandler);



