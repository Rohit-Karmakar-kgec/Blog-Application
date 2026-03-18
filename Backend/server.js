import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import uploadRouter from "./routes/uploadRoutes.js";
import galleryRouter from "./routes/galleryRoutes.js"
import cookieParser from "cookie-parser";

dotenv.config();
const app = express();

// Middleware
app.use(cors({
  origin: "http://localhost:5173", // EXACT frontend URL
  credentials: true
}));
app.use(express.json()); // To read JSON body
app.use(cookieParser())

// Connect DB
connectDB();

// Routes
app.use("/user", userRouter);
app.use("/upload", uploadRouter);
app.use("/gallery", galleryRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
 