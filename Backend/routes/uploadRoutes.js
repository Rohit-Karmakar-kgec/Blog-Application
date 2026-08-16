import express from "express";
import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import {uploadOnCloudinary as cloudinary} from "../config/cloudinary.js";

const router = express.Router();

// Storage configuration
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "mern_uploads",       // your folder name on cloudinary
    allowed_formats: ["jpg", "png", "jpeg"],
  },
});

const upload = multer({ storage });

// Upload API
router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }
    console.log("Uploaded file:", req.file.path);
    res.status(200).json({imageUrl: req.file.path})

  } catch (error) {
    res.status(500).json({error})
  }
});

export default router;
