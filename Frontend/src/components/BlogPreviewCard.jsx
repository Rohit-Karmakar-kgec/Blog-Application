import React, { useEffect, useState } from "react";
import { getUserById } from "../api/auth_Service";

const BlogPreviewCard = ({ blog }) => {
  // console.log("Inside card", blog);
  const { title, content, thumbnail_URL, createdAt, owner } = blog;

  // Get first ~18 words
  const previewText = content?.split(" ").slice(0, 18).join(" ") + "...";

  const [user, setuser] = useState();
  useEffect(() => {
    (async () => {
      setuser(await getUserById(owner))
    })()
  }, []);

  if(!user) return null;

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden relative hover:shadow-lg transition">
      {/* Thumbnail */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={thumbnail_URL}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Author Section */}
      <div className="absolute top-40 left-4 right-4 bg-white shadow-md rounded-xl px-4 py-2 flex items-center gap-3">
        <img
          src={user.avatar}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="text-sm">
          <p className="font-semibold text-gray-800">
            {user.username}
          </p>
          <p className="text-gray-500 text-xs">
            {new Date(createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16 p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">{previewText}</p>
      </div>
    </div>
  );
};

export default BlogPreviewCard;
