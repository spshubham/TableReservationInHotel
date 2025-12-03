const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// DB Connection
connectDB();

// Routes
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/upload", require("./upload/s3upload_demo"));
app.use("/api/tables",require("./routes/tableRoutes"));
app.use("/api/slots",require("./routes/slotsRoutes"))
app.use('/api/reservations', require('./routes/reservations'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
