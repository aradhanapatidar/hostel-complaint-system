const userRoutes = require("./routes/userRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const authRoutes = require("./routes/authRoutes");
const bcrypt = require("bcrypt");
const User = require("./model/user");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const SECRET_KEY = "hostel_management_secret";
const Complaint = require("./model/Complaint");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/", authRoutes);
app.use("/", complaintRoutes);
app.use("/", userRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/loginDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

// Test Route
app.get("/", (req, res) => {
    res.send("Server Running...");
});


// Start Server
app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});