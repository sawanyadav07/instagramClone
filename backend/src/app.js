// const express = require("express");
// const dotenv = require("dotenv");
// const path = require("path");
// const cookieParser = require('cookie-parser');
// const allRoute = require("./routes/allRoute.js");
// // const errorHandler = require("./middlewares/errorHandler.js") 
// const { connectDB } = require("./config/db.js");

// dotenv.config();
// const app = express();

// // ===== Connect Database =====
// // connectDB();
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(cookieParser());
// app.use(express.static(path.join(__dirname, "public")));   
// // app.use(errorHandler);

// // ===== Connect Database =====
// // connectDB();

// // ===== Routes =====
// // app.use("/api", allRoute);     // for API routes (backend)

// // ===== Start Server =====
// const PORT = process.env.PORT || 5600;
// app.listen(PORT, () => {
//   console.log(`✅ Server running on http://localhost:${PORT}`);
// });

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const {connectDB} = require('./config/db');
const allRoutes = require('./Routes/allRoutes');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

// connect DB
connectDB();

// middlewares
app.use(cors({ origin: true, credentials: true }));
app.use(express.json()); // parse JSON bodies

// routes
app.use('/api', allRoutes);


// // health
// app.get('/api/health', (req, res) => res.json({ ok: true }));

// error handler (last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
