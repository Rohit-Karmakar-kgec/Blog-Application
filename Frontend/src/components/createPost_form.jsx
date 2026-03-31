import { useState, useRef, useCallback } from "react";
import { create_Post } from "../api/post_Service.js";

export default function CreatePostForm({ dark = false }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const fileInputRef = useRef(null);

  const theme = {
    bg: dark ? "bg-[#0f1117]" : "bg-[#f7f5f0]",
    card: dark ? "bg-[#16191f]" : "bg-white",
    border: dark ? "border-[#2a2d36]" : "border-[#e8e4dd]",
    text: dark ? "text-[#e8e6e1]" : "text-[#1a1814]",
    sub: dark ? "text-[#6b7280]" : "text-[#9ca3af]",
    input: dark
      ? "bg-[#1e2130] border-[#2a2d36] text-[#e8e6e1] placeholder-[#4b5563] focus:border-amber-400"
      : "bg-[#faf9f7] border-[#e8e4dd] text-[#1a1814] placeholder-[#c4bfb8] focus:border-amber-500",
    dropzone: dark
      ? "bg-[#1e2130] border-[#2a2d36] hover:border-amber-400 hover:bg-[#232638]"
      : "bg-[#faf9f7] border-[#e8e4dd] hover:border-amber-500 hover:bg-[#fdf8f3]",
    dropzoneDrag: dark
      ? "border-amber-400 bg-[#232638] scale-[1.01]"
      : "border-amber-500 bg-[#fdf4e7] scale-[1.01]",
    label: dark ? "text-[#9ca3af]" : "text-[#6b7280]",
    divider: dark ? "border-[#2a2d36]" : "border-[#e8e4dd]",
    btnSecondary: dark
      ? "border border-[#2a2d36] text-[#9ca3af] hover:bg-[#1e2130] hover:text-[#e8e6e1]"
      : "border border-[#e8e4dd] text-[#9ca3af] hover:bg-[#f0ece5] hover:text-[#1a1814]",
    btnPrimary: dark
      ? "bg-amber-400 text-[#0f1117] hover:bg-amber-300 shadow-amber-400/20"
      : "bg-amber-500 text-white hover:bg-amber-600 shadow-amber-500/20",
    counter: dark ? "text-[#4b5563]" : "text-[#c4bfb8]",
    removeBtn: dark
      ? "bg-[#2a2d36] text-[#9ca3af] hover:bg-red-500/20 hover:text-red-400"
      : "bg-white text-[#9ca3af] hover:bg-red-50 hover:text-red-500",
  };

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

    const data = await create_Post(form)
    console.log(data)
  };

  const charCount = title.length;
  const titleMax = 120;

  return (
    <div
      className={`min-h-screen w-full ${theme.bg} transition-colors duration-300 py-12 px-4`}
      style={{ fontFamily: "'Lora', 'Georgia', serif" }}
    >
      {/* Google Font import */}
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
            <span className={`sans text-xs font-semibold tracking-[0.2em] uppercase ${theme.sub}`}>New Post</span>
            <span className={`w-8 h-px ${dark ? "bg-[#2a2d36]" : "bg-[#e8e4dd]"}`} />
          </div>
          <h1 className={`text-3xl font-bold leading-tight ${theme.text}`}>Write something worth reading</h1>
        </div>

        {/* Card */}
        <div className={`rounded-2xl border ${theme.card} ${theme.border} overflow-hidden shadow-sm`}>

          {/* Title field */}
          <div className="fade-up-1 p-7 pb-5">
            <div className="flex justify-between items-center mb-2">
              <label className={`sans text-xs font-semibold tracking-widest uppercase ${theme.label}`}>Title</label>
              <span className={`sans text-xs tabular-nums ${charCount > titleMax * 0.85 ? (dark ? "text-amber-400" : "text-amber-600") : theme.counter}`}>
                {charCount}/{titleMax}
              </span>
            </div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value.slice(0, titleMax))}
              placeholder="Give your story a headline…"
              className={`title-input w-full text-2xl font-semibold leading-snug bg-transparent border-b-2 pb-3 outline-none transition-colors duration-200 ${theme.text}
                ${dark ? "border-[#2a2d36] focus:border-amber-400 placeholder-[#3a3f52]" : "border-[#e8e4dd] focus:border-amber-500 placeholder-[#d4cfc8]"}
              `}
            />
          </div>

          <div className={`border-t ${theme.divider}`} />

          {/* Content / Body */}
          <div className="fade-up-2 p-7 pb-5">
            <div className="flex justify-between items-center mb-3">
              <label className={`sans text-xs font-semibold tracking-widest uppercase ${theme.label}`}>Content</label>
              <span className={`sans text-xs tabular-nums ${theme.counter}`}>
                {wordCount} {wordCount === 1 ? "word" : "words"}
              </span>
            </div>
            <textarea
              value={content}
              onChange={handleContentChange}
              placeholder="Start writing your story… let your thoughts flow freely."
              rows={10}
              className={`prose-textarea w-full bg-transparent outline-none resize-none text-base leading-relaxed transition-colors duration-200 ${theme.text}
                ${dark ? "placeholder-[#3a3f52]" : "placeholder-[#d4cfc8]"}
              `}
            />
          </div>

          <div className={`border-t ${theme.divider}`} />

          {/* Image Upload */}
          <div className="fade-up-3 p-7 pb-6">
            <label className={`sans text-xs font-semibold tracking-widest uppercase ${theme.label} block mb-3`}>
              Cover Image
            </label>

            {imagePreview ? (
              /* Preview */
              <div className="relative group rounded-xl overflow-hidden">
                <img
                  src={imagePreview}
                  alt="Cover preview"
                  className="w-full h-52 object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="sans px-4 py-2 text-sm font-medium bg-white text-[#1a1814] rounded-lg hover:bg-amber-50 transition-colors"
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
                <div className={`absolute bottom-3 right-3 sans text-xs px-2.5 py-1 rounded-full ${dark ? "bg-[#16191f]/80 text-[#9ca3af]" : "bg-white/80 text-[#6b7280]"} backdrop-blur-sm`}>
                  {image?.name}
                </div>
              </div>
            ) : (
              /* Drop zone */
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={`
                  drop-transition relative rounded-xl border-2 border-dashed cursor-pointer
                  flex flex-col items-center justify-center gap-3 py-12 px-6
                  ${dragging ? theme.dropzoneDrag : theme.dropzone}
                `}
              >
                {/* Icon */}
                <div className={`drop-transition w-12 h-12 rounded-full flex items-center justify-center
                  ${dragging
                    ? dark ? "bg-amber-400/20 text-amber-400" : "bg-amber-100 text-amber-600"
                    : dark ? "bg-[#2a2d36] text-[#6b7280]" : "bg-[#f0ece5] text-[#9ca3af]"
                  }`}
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
                  <p className={`sans text-sm font-medium ${dragging ? (dark ? "text-amber-400" : "text-amber-600") : theme.text}`}>
                    {dragging ? "Drop to upload" : "Drag & drop your cover image"}
                  </p>
                  <p className={`sans text-xs mt-1 ${theme.sub}`}>
                    or <span className={`underline underline-offset-2 ${dark ? "text-amber-400" : "text-amber-600"}`}>browse files</span> · PNG, JPG, WEBP up to 10MB
                  </p>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInput}
              className="hidden"
            />
          </div>

          <div className={`border-t ${theme.divider}`} />

          {/* Actions */}
          <div className="fade-up-4 p-5 flex items-center justify-between gap-3">
            <button 
            onClick={() => {handleSubmit("draft")}}
            className={`sans text-sm font-medium px-5 py-2.5 rounded-xl transition-all duration-200 ${theme.btnSecondary}`}>
              Save Draft
            </button>
            <div className="flex items-center gap-2">
              <span className={`sans text-xs ${theme.sub}`}>
                {title.trim() ? `"${title.slice(0, 28)}${title.length > 28 ? "…" : ""}"` : "Untitled post"}
              </span>
              <button
                onClick={() => {handleSubmit("published")}}
                disabled={!title.trim()}
                className={`sans text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-200 shadow-lg
                  ${!title.trim()
                    ? dark ? "bg-[#2a2d36] text-[#4b5563] cursor-not-allowed" : "bg-[#f0ece5] text-[#c4bfb8] cursor-not-allowed"
                    : theme.btnPrimary
                  }
                `}
              >
                Publish →
              </button>
            </div>
          </div>
        </div>

        {/* Hint */}
        <p className={`sans text-xs text-center mt-5 ${theme.sub}`}>
          Drafts are saved automatically · You can preview before publishing
        </p>
      </div>
    </div>
  );
}