import express from "express";
import { config } from "dotenv";
import connectDB from "./config/db.js";
config();

connectDB();

const app = express();

const PORT = process.env.PORT;

app.listen(PORT || 3000, () => {
  console.log("Server started on port :", PORT || 3000);
});
