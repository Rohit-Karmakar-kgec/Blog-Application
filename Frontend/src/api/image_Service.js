import axios from "axios";

const API_URL = "http://localhost:5000";

// upload image
export const uploadImage = async (file) => {
  try {
    const formData = new FormData();
    formData.append("image", file); // "image" matches your backend multer field

    const res = await axios.post(`${API_URL}/upload`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return res.data.imageUrl; // 👈 return Cloudinary URL
  } catch (error) {
    console.error("Image upload failed:", error);
    throw error;
  }
};

// get image by url