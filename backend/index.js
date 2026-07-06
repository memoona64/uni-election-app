const express = require('express');
const upload = require("express-fileupload");
const cors = require('cors');
const mongoose = require('mongoose');
require("dotenv").config();

const app = express();

// ✅ Fix: Clean and correct CORS setup
app.use(cors({
  origin: 'http://localhost:5174', 
  credentials: true
}));



// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(upload());

// Routes
const Routes = require("./routes/Routes.js");
app.use('/api', Routes);

// Error Middleware
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
app.use(notFound);
app.use(errorHandler);

// Connect DB and start server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URL)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server is running on port ${PORT}`);
    });
  })
  .catch(err => console.error('❌ MongoDB connection error:', err));
