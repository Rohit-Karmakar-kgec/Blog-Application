import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import uploadRouter from "./routes/uploadRoutes.js";
import postRouter from "./routes/postRoutes.js"
import cookieParser from "cookie-parser";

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
app.use("/post", postRouter)
app.use("/upload", uploadRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
 