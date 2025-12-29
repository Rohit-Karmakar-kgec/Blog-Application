import axios from "axios";

const API_URL = "http://localhost:5000/gallery";

// upload gallery image to db
export const uploadImage = async (imageData) => {
    const res = await axios.post(`${API_URL}/uploadGalleryImages`, imageData);
    console.log("Upload response:", res.data);
    return res.data;
}

// get all images from db
export const getAllImages = async () => {
    const res = await axios.post(`${API_URL}/getGalleryImages`);
    return res.data;
}