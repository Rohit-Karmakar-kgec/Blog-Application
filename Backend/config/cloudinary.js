import { v2 as cloudinary } from "cloudinary";
import fs from "fs"

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadOnCloudinary = async (localFilePath) => {
  try {
    if(!localFilePath) return null
    // upload the file on cloudinary
    const res = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto"
    })

    return res
  } catch (error) {
    // remove the locally saved file 
    console.log("CLOUDINARY FAILED: ", error)
    fs.unlinkSync(localFilePath)
  }
}

const deleteFromCloudinary = async (url, type) => {
  try {
    const parts = url.split("/upload/")[1];

    const withoutVersion = parts.replace(/^v\d+\//, "");

    const publicId = withoutVersion.substring(0, withoutVersion.lastIndexOf("."));

    await cloudinary.uploader.destroy(publicId, {resresource_type: type});
  } catch (error) {
    console.log("Deletion from Cloudinary failed!: ", error)
  }
}

export { uploadOnCloudinary, deleteFromCloudinary };
