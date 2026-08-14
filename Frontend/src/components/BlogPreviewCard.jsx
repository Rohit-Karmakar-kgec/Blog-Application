import React, { useEffect, useState } from "react";
import { getUserById } from "../api/auth_Service";
import { useSelector } from "react-redux";

const BlogPreviewCard = ({ blog, onClick }) => {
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

    const theme = useSelector((state) => state.layout.theme);

  if(!user) return null;

  return (
    <div className="rounded-2xl shadow-md overflow-hidden relative hover:shadow-lg transition" 
    style={{ background: theme.bgCard}}
    onClick={onClick}>
      {/* Thumbnail */}
      <div className="h-48 w-full overflow-hidden">
        <img
          src={thumbnail_URL}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Author Section */}
      <div className="shadow-md rounded-xl px-4 py-2 m-4 flex items-center gap-3"
          style={{background: theme.border}}
      >
        <img
          src={user.avatar}
          className="w-9 h-9 rounded-full object-cover"
          />
        <div className="text-m">
          <p className="font-semibold text-gray-800"
          style={{color: theme.btnPrimaryText}}
          >
            {user.username}
          </p>
          <p className="text-gray-500 text-xs"
          style={{color: theme.btnPrimaryText}}
          >
            {new Date(createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-bold mb-2 line-clamp-2"
          style={{color: theme.text}}
        >
          {title}
        </h3>
        <p className="text-sm leading-relaxed opacity-50"
          style={{color: theme.text}}
        >{previewText}</p>
      </div>
    </div>
  );
};

export default BlogPreviewCard;
