import express from "express";
import GalleryImage from "../models/galleryImageModel.js"

const router = express.Router();

// upload in gallery
router.post("/gallery/uploadGalleryImages", async (req, res) => {
    try {
        const { imageUrl, uploadedBy, caption } = req.body;
        const newImage = await GalleryImage({
            imageUrl,
            uploadedBy,
            caption,
            date: new Date(),
            likeCount: 0
        })
        await newImage.save();

        res.status(201).json({
            message: "Image saved to gallery",
            image: newImage
        });
    } catch (error) {
        console.log("Error in gallery upload:", error);
        res.status(500).json({ error: error.message });
    }
});

router.post("/gallery/getGalleryImages", async (req, res) => {
    try {
        const images = await GalleryImage.find().sort({ date: -1 });
        res.status(200).json(images)
    } catch (error) {
        console.error("Gallery fetch error:", err);
        res.status(500).json({ message: "Server error" });
    }
});

export default router;