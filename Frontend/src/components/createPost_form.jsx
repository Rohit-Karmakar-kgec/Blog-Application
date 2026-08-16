import { useState, useRef, useCallback } from "react";
import { create_Post } from "../api/post_Service.js";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function CreatePostForm({ dark = false }) {
const navigateTo = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [status, setStatus] = useState("draft");
  const [hide, setHide] = useState(false);
  const fileInputRef = useRef(null);

  const mode = useSelector((state) => state.layout.mode);
  const theme = useSelector((state) => state.layout.theme);

  //
  const handleContentChange = (e) => {
    const val = e.target.value;
    setContent(val);
    setWordCount(val.trim() === "" ? 0 : val.trim().split(/\s+/).length);
  };

  const processFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setImage(file);
    const reader = new FileReader();
    reader.onload = (e) => setImagePreview(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  }, []);

  const handleDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const handleDragLeave = () => setDragging(false);

  const handleFileInput = (e) => processFile(e.target.files[0]);
  const removeImage = () => { setImage(null); setImagePreview(null); if (fileInputRef.current) fileInputRef.current.value = ""; };

  const handleSubmit = async (status) => {
    const form = new FormData()
    form.append("title", title)
    form.append("content", content)
    form.append("status", status)
    form.append("thumbnail", image)

    console.log(form)

    try {
      const data = await create_Post(form)
      console.log("Post created: ", data)
      alert("Post created successfully!")
      navigateTo(`/blog/${data._id}`)
    } catch (error) {
      console.log("Error at creating post: ", error.message)
    }
    // console.log(data)
  };

  const charCount = title.length;
  const titleMax = 120;

 return (
    <div
      className="min-h-screen w-full transition-colors duration-300 py-12 px-4"
      style={{ fontFamily: "'Lora', 'Georgia', serif", background: theme.bgSecondary }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@400;500;600&display=swap');
        .prose-textarea { font-family: 'Lora', Georgia, serif; line-height: 1.85; }
        .title-input { font-family: 'Lora', Georgia, serif; }
        .sans { font-family: 'DM Sans', sans-serif; }
        .drop-transition { transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.4s ease forwards; }
        .fade-up-1 { animation: fadeUp 0.4s ease 0.05s both; }
        .fade-up-2 { animation: fadeUp 0.4s ease 0.12s both; }
        .fade-up-3 { animation: fadeUp 0.4s ease 0.2s both; }
        .fade-up-4 { animation: fadeUp 0.4s ease 0.28s both; }
      `}</style>

      <div className="w-full mx-auto">

        {/* Header */}
        <div className="mb-10 fade-up">
          <div className="flex items-center gap-2 mb-3">
            <span className="sans text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: theme.textSub }}>New Post</span>
            <span className="w-8 h-px" style={{ background: theme.border }} />
          </div>
          <h1 className="text-3xl font-bold leading-tight" style={{ color: theme.text }}>Write something worth reading</h1>
        </div>

        {/* Card */}
        <div className="rounded-2xl overflow-hidden shadow-sm border" style={{ background: theme.bgCard, borderColor: theme.border }}>

          {/* Title field */}
          <div className="fade-up-1 p-7 pb-5">
            <div className="flex justify-between items-center mb-2">
              <label className="sans text-xs font-semibold tracking-widest uppercase" style={{ color: theme.textSub }}>Title</label>
              <span
                className="sans text-xs tabular-nums"
                style={{ color: charCount > titleMax * 0.85 ? '#d97706' : theme.textSub }}
              >
                {charCount}/{titleMax}
              </span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value.slice(0, titleMax))}
              placeholder="Give your story a headline…"
              className="title-input w-full text-2xl font-semibold leading-snug bg-transparent outline-none transition-colors duration-200 pb-3"
              style={{
                color: theme.text,
                borderBottom: `2px solid ${theme.border}`,
                caretColor: theme.text,
              }}
            />
          </div>

          <div className="border-t" style={{ borderColor: theme.border }} />

          {/* Content / Body */}
          <div className="fade-up-2 p-7 pb-5">
            <div className="flex justify-between items-center mb-3">
              <label className="sans text-xs font-semibold tracking-widest uppercase" style={{ color: theme.textSub }}>Content</label>
              <span className="sans text-xs tabular-nums" style={{ color: theme.textSub }}>
                {wordCount} {wordCount === 1 ? "word" : "words"}
              </span>
            </div>
            <textarea
              value={content}
              onChange={handleContentChange}
              placeholder="Start writing your story… let your thoughts flow freely."
              rows={10}
              className="prose-textarea w-full bg-transparent outline-none resize-none text-base leading-relaxed transition-colors duration-200"
              style={{ color: theme.text }}
            />
          </div>

          <div className="border-t" style={{ borderColor: theme.border }} />

          {/* Image Upload */}
          <div className="fade-up-3 p-7 pb-6">
            <label className="sans text-xs font-semibold tracking-widest uppercase block mb-3" style={{ color: theme.textSub }}>
              Cover Image
            </label>

            {imagePreview ? (
              <div className="relative group rounded-xl overflow-hidden">
                <img src={imagePreview} alt="Cover preview" className="w-full h-52 object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="sans px-4 py-2 text-sm font-medium bg-white rounded-lg hover:bg-amber-50 transition-colors"
                    style={{ color: theme.text }}
                  >
                    Replace
                  </button>
                  <button
                    onClick={removeImage}
                    className="sans px-4 py-2 text-sm font-medium bg-white/20 text-white border border-white/40 rounded-lg hover:bg-red-500/60 transition-colors"
                  >
                    Remove
                  </button>
                </div>
                <div className="absolute bottom-3 right-3 sans text-xs px-2.5 py-1 rounded-full backdrop-blur-sm" style={{ background: theme.surface, color: theme.textSub }}>
                  {image?.name}
                </div>
              </div>
            ) : (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className="drop-transition relative rounded-xl border-2 border-dashed cursor-pointer flex flex-col items-center justify-center gap-3 py-12 px-6"
                style={{
                  borderColor: dragging ? theme.btnPrimary : theme.border,
                  background: dragging ? theme.surface : theme.input,
                }}
              >
                <div
                  className="drop-transition w-12 h-12 rounded-full flex items-center justify-center"
                  style={{
                    background: dragging ? theme.bgSecondary : theme.surface,
                    color: dragging ? theme.btnPrimary : theme.textSub,
                  }}
                >
                  {dragging ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <polyline points="8 17 12 21 16 17" />
                      <line x1="12" y1="12" x2="12" y2="21" />
                      <path d="M20.88 18.09A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.29" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <polyline points="21 15 16 10 5 21" />
                    </svg>
                  )}
                </div>

                <div className="text-center">
                  <p className="sans text-sm font-medium" style={{ color: dragging ? theme.btnPrimary : theme.text }}>
                    {dragging ? "Drop to upload" : "Drag & drop your cover image"}
                  </p>
                  <p className="sans text-xs mt-1" style={{ color: theme.textSub }}>
                    or <span className="underline underline-offset-2" style={{ color: theme.btnPrimary }}>browse files</span> · PNG, JPG, WEBP up to 10MB
                  </p>
                </div>
              </div>
            )}

            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileInput} className="hidden" />
          </div>

          <div className="border-t" style={{ borderColor: theme.border }} />

          {/* Actions */}
          <div className="fade-up-4 p-5 flex items-center justify-between gap-3">
            <button
              onClick={() => { handleSubmit("draft") }}
              className="sans text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200"
              style={{ background: '#FFB357', color: '#FFFFFF' }}
            >
              Save Draft
            </button>
            <div className="flex items-center gap-2">
              <span className="sans text-xs" style={{ color: theme.textSub }}>
                {title.trim() ? `"${title.slice(0, 28)}${title.length > 28 ? "…" : ""}"` : "Untitled post"}
              </span>
              <button
                onClick={() => { handleSubmit("published") }}
                disabled={!title.trim()}
                className="sans text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-200 shadow-lg"
                style={{
                  background: title.trim() ? '#33AA33' : theme.btnPrimary,
                  color: title.trim() ? '#FFFFFF' : theme.btnPrimaryText,
                  cursor: title.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                Publish →
              </button>
            </div>
          </div>
        </div>

        {/* Hint */}
        <p className="sans text-xs text-center mt-5" style={{ color: theme.textSub }}>
          Drafts are saved automatically · You can preview before publishing
        </p>
      </div>
    </div>
  );
}