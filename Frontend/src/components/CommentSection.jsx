import { useSelector } from "react-redux";
import CommentForm from "./CommentForm";

export default function CommentSection({ comments }) {
  // console.log("comments section: ", comments);

  const theme = useSelector((state) => state.layout.theme); 
  return (
    <>
      <aside
        className="w-full lg:w-[38%] lg:sticky lg:top-6 rounded-2xl shadow-sm  border"
        style={{ background: theme.bgCard, borderColor: theme.border }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-5 border-b"
          style={{ borderColor: theme.border }}
        >
          <h2
            className="font-sans-dm font-semibold text-sm tracking-wide"
            style={{ color: theme.text }}
          >
            Comments
          </h2>
          <span
            className="font-sans-dm text-xs px-2.5 py-1 rounded-full"
            style={{ background: theme.chip, color: theme.chipText }}
          >
            {comments.length}
          </span>
        </div>

        {/* Comment input */}
        <CommentForm/>

        {/* Comments list */}
        {/* { comments.length < 0 : } */}
        <div
          className="overflow-y-auto px-6 py-4 flex flex-col gap-4"
          style={{ maxHeight: "520px" }}
        >
          {comments.length > 0 ? (
            <>
              {comments.map((c) => (
                <div
                  key={c._id}
                  className="rounded-xl p-4"
                  style={{ background: theme.surface }}
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={c.OwnerAvatar}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="font-sans-dm text-xs font-semibold"
                          style={{ color: theme.text }}
                        >
                          {c.ownerName}
                        </span>
                        <span
                          className="font-sans-dm text-[10px] flex-shrink-0"
                          style={{ color: theme.textSub }}
                        >
                          {c.createdAt}
                        </span>
                      </div>
                      <p
                        className="font-sans-dm text-sm leading-relaxed"
                        style={{ color: theme.textSub }}
                      >
                        {c.commentText}
                      </p>
                      <button
                        className="font-sans-dm mt-2 text-xs flex items-center gap-1 transition-colors"
                        style={{ color: theme.textSub }}
                        onMouseEnter={(e) =>
                          (e.currentTarget.style.color = theme.accent)
                        }
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = theme.textSub)
                        }
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-3 h-3"
                        >
                          <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z" />
                          <path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
                        </svg>
                        {c.likes}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : null}
        </div>
      </aside>
    </>
  );
}
