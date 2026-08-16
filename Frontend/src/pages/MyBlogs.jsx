import { React, useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Search, PenLine, X } from "lucide-react";
import { get_Post_By_User_Id } from "../api/post_Service";
import BlogList from "../components/BlogList";

export default function MyBlogs() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.userData);
  const theme = useSelector((state) => state.layout.theme);

  // fetch this user's blogs
  const [blogData, setBlogData] = useState();
  useEffect(() => {
    (async () => {
      try {
        setBlogData(await get_Post_By_User_Id("published"));
      }catch (error) {
        console.log("Error fetching user blogs: ", error.message);
      }
    })();
  }, [user]);

  const blogRef = useRef(null);

  // search / filter / sort
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("All");
  const [sort, setSort] = useState("newest");

  const tags = useMemo(() => {
    if (!blogData) return ["All"];
    return ["All", ...new Set(blogData.map((b) => b.tag))];
  }, [blogData]);

  const stats = useMemo(() => {
    if (!blogData) return { total: 0, published: 0, drafts: 0 };
    return {
      total: blogData.length,
      published: blogData.filter((b) => b.status === "published").length,
      drafts: blogData.filter((b) => b.status === "draft").length,
    };
  }, [blogData]);

  const filteredBlogs = useMemo(() => {
    if (!blogData) return [];
    const list = blogData.filter((b) => {
      const matchesQuery = b.title?.toLowerCase().includes(query.toLowerCase());
      const matchesTag = activeTag === "All" || b.tag === activeTag;
      return matchesQuery && matchesTag;
    });
    return [...list].sort((a, b) => {
      if (sort === "newest") return new Date(b.createdAt) - new Date(a.createdAt);
      if (sort === "oldest") return new Date(a.createdAt) - new Date(b.createdAt);
      if (sort === "views") return (b.views || 0) - (a.views || 0);
      return 0;
    });
  }, [blogData, query, activeTag, sort]);

  return (
    <>
      <div
        className="flex flex-col w-full min-h-screen px-6 md:px-12 py-10"
        style={{ background: theme.bg }}
      >
        <div className="max-w-5xl w-full mx-auto">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-2"
                style={{ color: theme.accent }}
              >
                {stats.total} entries
              </p>
              <h1 className="text-4xl md:text-5xl font-bold" style={{ color: theme.text }}>
                My Blogs
              </h1>
              <p className="mt-2 max-w-md text-sm" style={{ color: theme.textSub }}>
                Everything you've written, in one place.
              </p>
            </div>

            <button
              onClick={() => navigate("../create")}
              className="flex items-center gap-2 px-4 py-2.5 rounded-md text-sm font-semibold whitespace-nowrap transition hover:opacity-90"
              style={{ background: theme.btnPrimary, color: theme.btnPrimaryText }}
            >
              <PenLine size={15} /> New entry
            </button>
          </div>

          {/* Stats strip */}
          <div
            className="flex flex-wrap gap-x-5 gap-y-1 mt-6 mb-7 px-4 py-3 rounded-md text-xs"
            style={{
              background: theme.surface,
              border: `1px solid ${theme.border}`,
              color: theme.textSub,
            }}
          >
            <span>
              <b style={{ color: theme.text }}>{stats.total}</b> total
            </span>
            <span>
              <b style={{ color: theme.text }}>{stats.published}</b> published
            </span>
            <span>
              <b style={{ color: theme.text }}>{stats.drafts}</b> drafts
            </span>
          </div>

          {/* Search + sort + new entry row */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2"
                style={{ color: theme.textSub }}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search your entries..."
                className="w-full pl-9 pr-3 py-2.5 rounded-md text-sm outline-none"
                style={{
                  background: theme.input,
                  border: `1px solid ${theme.inputBorder}`,
                  color: theme.text,
                }}
              />
            </div>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-3 py-2.5 rounded-md text-sm outline-none cursor-pointer"
              style={{
                background: theme.input,
                border: `1px solid ${theme.inputBorder}`,
                color: theme.text,
              }}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>

          {/* Tag filter chips */}
          <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag) => {
              const isActive = activeTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium transition"
                  style={{
                    background: isActive ? theme.accent : theme.chip,
                    color: isActive ? theme.bgCard : theme.chipText,
                  }}
                >
                  {tag}
                </button>
              );
            })}
            {(query || activeTag !== "All") && (
              <button
                onClick={() => {
                  setQuery("");
                  setActiveTag("All");
                }}
                className="flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium"
                style={{ background: theme.chip, color: theme.chipText }}
              >
                <X size={11} /> clear
              </button>
            )}
          </div>
        </div>

        {/* Heading above the grid, matching the Home.jsx pattern */}
        <h2 className="text-2xl font-bold text-center mb-6" style={{ color: theme.text }}>
          {activeTag === "All" ? "All Entries" : activeTag}
        </h2>

        <BlogList ref={blogRef} blogs={filteredBlogs} />
      </div>
    </>
  );
}