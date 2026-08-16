import React, { useState } from "react";
import { useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faThumbsUp,
  faHeart,
  faEyeSlash,
  faPenToSquare,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { toggle_Hide } from "../api/post_Service";
import { useNavigate } from "react-router-dom";
import { delete_Post, like_Dislike_Post, favorite_Post } from "../api/post_Service";

export default function BlogCard({
  blog,
  author,
  onToggleVisibility,
}) {
  const user = useSelector((state) => state.auth.userData);
  const theme = useSelector((state) => state.layout.theme);

  const navigateTo = useNavigate();

  const [isLiked, setIsLiked] = useState(blog.likedBy?.includes(user._id) ?? false);
  const [isFav, setIsFav] = useState(user.favouritePosts.includes(blog._id));
  const [likeCount, setLikeCount] = useState(blog.likedBy?.length ?? 0);
  const [isHidden, setIsHidden] = useState(blog.hidden ?? false);

  const isOwner = user._id === (author?._id ?? blog.owner);

  const handleLike = async () => {
    const next = !isLiked;
    setIsLiked(next);
    setLikeCount((c) => c + (next ? 1 : -1));
    try {
      await like_Dislike_Post(blog._id);
    } catch (error) {
      console.log("Error liking/disliking post: ", error.message);
      // Revert state changes on error
      setIsLiked(!next);
      setLikeCount((c) => c + (next ? -1 : 1));
    }
  };

  const handleFavourite = async () => {
    const next = !isFav;
    setIsFav(next);
    try {
      await favorite_Post(blog._id);
    } catch (error) {
      console.log("Error favoriting/unfavoriting post: ", error.message);
      setIsFav(!next);
    }
  };

  const handleToggleVisibility = () => {
    const next = !isHidden;
    setIsHidden(next);
    onToggleVisibility?.(blog._id, next);
    toggle_Hide(blog._id);
  };

  const handleEdit = () => {
    navigateTo(`../edit/${blog._id}`);
  }

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      // Call the delete API
      try {
        delete_Post(blog._id);
        alert("Post deleted successfully.");
        navigateTo("../"); // Redirect to the user's blogs page
      } catch (error) {
        console.error("Error deleting post:", error);
        alert("Failed to delete the post. Please try again.");
      }
    }
  };

  return (
    <article
      className="w-full lg:w-[62%] rounded-2xl overflow-hidden shadow-sm border"
      style={{ background: theme.bgCard, borderColor: theme.border }}
    >
      {/* Thumbnail */}
      <div className="w-full h-64 overflow-hidden relative">
        <img
          src={blog.thumbnail_URL}
          alt={blog.title}
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.92)" }}
        />

        {/* Owner-only visibility toggle, overlaid on the thumbnail */}
        {isOwner && (
          <div className="absolute top-4 right-4 flex items-center gap-2">
            {/* Visibility */}
            <button
              onClick={handleToggleVisibility}
              className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm transition hover:opacity-90"
              style={{
                background: isHidden ? theme.danger : "rgba(0,0,0,0.55)",
                color: "#FFFFFF",
              }}
            >
              <FontAwesomeIcon
                icon={isHidden ? faEyeSlash : faEye}
                className="w-3.5 h-3.5"
              />
              {isHidden ? "Hidden" : "Public"}
            </button>

            {/* Edit */}
            <button
              onClick={handleEdit}
              className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm transition hover:opacity-90"
              style={{
                background: "rgba(0,0,0,0.55)",
                color: "#FFFFFF",
              }}
            >
              <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
              Edit
            </button>

            {/* Delete */}
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm transition hover:opacity-90"
              style={{
                background: "rgba(0,0,0,0.55)",
                color: "#FFFFFF",
              }}
            >
              <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
              Delete
            </button>
          </div>
        )}
      </div>

      <div className="p-8 md:p-10">
        {/* Hidden banner, only the owner sees this context */}
        {isOwner && isHidden && (
          <div
            className="flex items-center gap-2 text-xs font-semibold mb-5 px-3 py-2 rounded-lg"
            style={{ background: theme.surface, color: theme.danger }}
          >
            <FontAwesomeIcon icon={faEyeSlash} className="w-3.5 h-3.5" />
            Only you can see this post. Readers won't find it until you make it
            public.
          </div>
        )}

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
              className="w-10 h-10 rounded-full object-cover border-2"
              style={{ borderColor: theme.accent }}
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
            {new Date(blog.createdAt).toLocaleDateString()}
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
            onClick={handleLike}
            className="action-btn flex items-center gap-1.5 text-sm font-sans-dm transition hover:opacity-75"
            style={{ color: isLiked ? theme.btnPrimary : theme.textSub }}
            aria-pressed={isLiked}
          >
            <FontAwesomeIcon icon={faThumbsUp} className="w-4 h-4" />
            {likeCount}
          </button>

          <span style={{ color: theme.textSub }}>·</span>

          {/* Favourite / heart */}
          <button
            onClick={handleFavourite}
            className="action-btn flex items-center gap-1.5 text-sm transition hover:opacity-75"
            style={{ color: isFav ? theme.danger : theme.textSub }}
            aria-pressed={isFav}
            aria-label={isFav ? "Remove from favourites" : "Add to favourites"}
          >
            <FontAwesomeIcon icon={faHeart} className="w-4 h-4" />
          </button>
        </div>

        {/* Blog content */}
        <div
          className="font-lora text-[1.05rem] leading-relaxed mt-8 text-justify"
          style={{ color: theme.text }}
        >
          {blog.content}
        </div>
      </div>
    </article>
  );
}
