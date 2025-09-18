// const express = require("express");

// import dotenv from "dotenv";
// // import mongoose from "mongoose";

// dotenv.config();
// const app = express();

// // middleware
// app.use(express.json());

// // mongoose
// // mongoose.connect(process.env.MONGO_URL)
// // .then(() => console.log("Mongoldc connect"))
// // .catch(() => console.log("mongrodb error"));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server is running Port ${PORT}`));

import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
