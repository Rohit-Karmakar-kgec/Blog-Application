import React, { useEffect, useState } from "react";
import { getUserById } from "../api/auth_Service";
import { useSelector } from "react-redux";
import { Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BlogPreviewCard = ({ blog, onLike }) => {
  const navigateTo = useNavigate()

  const { title, content, thumbnail_URL, createdAt, owner, likedBy = [] } = blog;

  // Get first ~18 words
  const previewText = content?.split(" ").slice(0, 18).join(" ") + "...";
  const readTime = Math.max(1, Math.round((content?.split(" ").length || 0) / 200));

  const [user, setUser] = useState();
  useEffect(() => {
    (async () => {
      setUser(await getUserById(owner));
    })();
  }, [owner]);

  const theme = useSelector((state) => state.layout.theme);
  const currentUser = useSelector((state) => state.auth.userData);

  const isLiked = currentUser && likedBy.includes(currentUser._id);
  const likeCount = likedBy.length;
  const formatCount = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n);

  const navigateToFullBlog = () => {navigateTo(`/blog/${blog._id}`)};
  const navigateToEditBlog = () => {navigateTo(`/blog/edit/${blog._id}`)};

  const onClick = blog.status === "draft" ? navigateToEditBlog : navigateToFullBlog;

  // Skeleton while the author loads, instead of rendering nothing
  if (!user) {
    return (
      <div
        className="rounded-2xl shadow-md overflow-hidden animate-pulse"
        style={{ background: theme.bgCard }}
      >
        <div className="h-48 w-full" style={{ background: theme.surface }} />
        <div
          className="rounded-xl h-14 mx-4 -mt-6 relative z-10"
          style={{ background: theme.surface, border: `1px solid ${theme.border}` }}
        />
        <div className="p-4 space-y-2">
          <div className="h-4 rounded w-3/4" style={{ background: theme.surface }} />
          <div className="h-3 rounded w-full" style={{ background: theme.surface }} />
          <div className="h-3 rounded w-2/3" style={{ background: theme.surface }} />
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onClick}
      className="rounded-2xl shadow-md overflow-hidden relative cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
      style={{ background: theme.bgCard }}
    >
      {/* Thumbnail */}
      <div className="h-48 w-full overflow-hidden relative group">
        <img
          src={thumbnail_URL}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span
          className="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-1 rounded-full"
          style={{ background: theme.chip, color: theme.chipText }}
        >
          {readTime} min read
        </span>
      </div>

      {/* Floating Author Section — overlaps the thumbnail edge */}
      <div
        className="shadow-md rounded-xl px-3 py-2 mx-4 -mt-6 relative z-10 flex items-center gap-2.5"
        style={{ background: theme.bgCard, border: `1px solid ${theme.border}` }}
      >
        <img
          src={user.avatar}
          alt={user.username}
          className="w-8 h-8 rounded-full object-cover flex-shrink-0"
        />
        <div className="leading-tight overflow-hidden">
          <p className="font-semibold text-sm truncate" style={{ color: theme.text }}>
            {user.username}
          </p>
          <p className="text-xs" style={{ color: theme.textSub }}>
            {new Date(createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pt-3 pb-4">
        <h3 className="text-lg font-bold mb-1.5 line-clamp-2" style={{ color: theme.text }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed line-clamp-2 mb-3" style={{ color: theme.textSub }}>
          {previewText}
        </p>

        {/* Footer: like count */}
        <div className="flex items-center pt-3" style={{ borderTop: `1px solid ${theme.border}` }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onLike?.(blog._id);
            }}
            className="flex items-center gap-1.5 text-xs font-medium transition hover:opacity-70"
            style={{ color: isLiked ? theme.danger : theme.textSub }}
          >
            <Heart size={15} strokeWidth={2} fill={isLiked ? theme.danger : "none"} />
            {formatCount(likeCount)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogPreviewCard;