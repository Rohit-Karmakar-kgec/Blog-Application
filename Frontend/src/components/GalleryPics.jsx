import {React, useState, useEffect} from "react";
import { getAllImages } from "../api/gallery_Services";
import { Link } from "react-router-dom";

export default function GalleryPics() {
  const [images, setImages] = useState(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
          const data = await getAllImages();
          console.log("fetched images:", data);
        setImages(data);
      } catch (err) {
        console.error("Error fetching images", err);
      }
    };
    fetchImages();
  }, []);

  return (
    <>
      <div className="p-4">
        <h2 className="text-2xl font-semibold mb-4">📸 Gallery</h2>

        <Link to='upload'>upload image</Link>

        <div className="flex flex-wrap gap-4">
          {images?.map((img) => (
            <div
              key={img._id}
              className="w-56 bg-white border rounded-lg shadow-sm p-3 flex flex-col"
            >
              {/* Top section */}
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-semibold text-gray-800">
                  {img.uploadedBy}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(img.date).toLocaleString()}
                </span>
              </div>

              {/* Image */}
              <img
                src={img.imageUrl}
                alt={img.caption}
                className="w-full h-40 object-cover rounded-md mb-2"
              />

              {/* Bottom section */}
              <div className="flex justify-between items-center">
                <span className="text-sm text-red-500 font-medium">
                  ❤️ {img.likeCount}
                </span>
                <span className="text-xs text-gray-600 truncate">
                  {img.caption}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
