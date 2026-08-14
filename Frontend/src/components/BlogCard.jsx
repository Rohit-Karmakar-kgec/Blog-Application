import React, { useState } from "react";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faThumbsUp, faHeart } from "@fortawesome/free-solid-svg-icons";
// import { faEye, faThumbsUp, faHeart } from "@fortawesome/free-regular-svg-icons";

export default function BlogCard({ blog, author }) {
  const user = useSelector((state) => state.auth.userData);

  const [isLiked, setisLiked] = useState(user.likedPost.includes(blog._id));
  const [isFav, setisFav] = useState(user.favouritePosts.includes(blog._id));

  const theme = useSelector((state) => state.layout.theme);

  return (
    <>
      <article
        className="w-full lg:w-[62%] rounded-2xl overflow-hidden shadow-sm border"
        style={{ background: theme.bgCard, borderColor: theme.border }}
      >
        {/* Thumbnail */}
        <div className="w-full h-64 overflow-hidden">
          <img
            src={blog.thumbnail_URL}
            alt={blog.title}
            className="w-full h-full object-cover"
            style={{ filter: "brightness(0.92)" }}
          />
        </div>

        <div className="p-8 md:p-10">
          {/* Title */}
          <h1
            className="font-lora font-black leading-[1.1] mb-6"
            style={{
              fontSize: "clamp(1.7rem, 3vw, 2.4rem)",
              color: theme.text,
            }}
          >
            {blog.title}
          </h1>

          {/* Author row */}
          <div
            className="flex items-center justify-between flex-wrap gap-4 pb-5 border-b"
            style={{ borderColor: theme.border }}
          >
            <div className="flex items-center gap-3">
              <img
                src={author.avatar}
                alt={author.username}
                className="w-10 h-10 rounded-full object-cover ring-2"
                style={{ ringColor: theme.accent }}
              />
              <div>
                <p
                  className="font-sans-dm text-sm font-semibold"
                  style={{ color: theme.text }}
                >
                  {author.username}
                </p>
              </div>
            </div>
            <span
              className="font-sans-dm text-xs"
              style={{ color: theme.textSub }}
            >
              {blog.createdAt}
            </span>
          </div>

          {/* Stats row */}
          <div
            className="flex items-center gap-4 py-4 border-b"
            style={{ borderColor: theme.border }}
          >
            {/* Views */}
            <div
              className="flex items-center gap-1.5 text-sm"
              style={{ color: theme.textSub }}
            >
              <FontAwesomeIcon icon={faEye} className="w-4 h-4" />
              <span className="font-sans-dm">{blog.views} views</span>
            </div>

            <span style={{ color: theme.textSub }}>·</span>

            {/* Like button */}
            <button
              className="action-btn flex items-center gap-1.5 text-sm"
              style={{ color: theme.btnPrimary }}
            >
              <FontAwesomeIcon
                icon={faThumbsUp}
                //   style={}
              />
            </button>

            <span style={{ color: theme.textSub }}>·</span>

            {/* Favourite / heart */}
            <button
              className="action-btn flex items-center gap-1.5 text-sm"
              style={{ color: theme.accentSub }}
            >
              <FontAwesomeIcon icon={faHeart} />
            </button>
          </div>

          {/* Blog content */}
          <div
            className="font-lora text-[1.05rem] mt-8 text-justify"
            style={{ color: theme.text }}
          >
            {blog.content}
          </div>
        </div>
      </article>
    </>
  );
}
