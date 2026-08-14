import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { add_Comment } from '../api/post_Service';

export default function CommentForm() {
    const [commentText, setCommentText] = useState("");
    const user = useSelector((state) => state.auth.userData)
    const { blog_id } = useParams()
    
    const handleComment = async () => {
       const res = await add_Comment(blog_id, commentText)
      //  console.log(res.data);
       
    }

  const theme = useSelector((state) => state.layout.theme);

    return(
        <>
        <div
          className="px-6 py-5 border-b"
          style={{ borderColor: theme.border }}
        >
          <div className="flex gap-3">
            <img
              src={user.avatar}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0 mt-1"
            />
            <div className="flex-1 flex flex-col gap-2">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your thoughts…"
                rows={3}
                className="font-sans-dm w-full text-sm rounded-xl px-4 py-3 outline-none resize-none transition-colors duration-200"
                style={{
                  background: theme.input,
                  border: `1px solid ${theme.inputBorder}`,
                  color: theme.text,
                }}
              />
              <button
                onClick={handleComment}
                disabled={!commentText.trim()}
                className="font-sans-dm self-end text-xs font-semibold px-5 py-2 rounded-full transition-all duration-200"
                style={{
                  background: commentText.trim()
                    ? theme.btnPrimary
                    : theme.surface,
                  color: commentText.trim()
                    ? theme.btnPrimaryText
                    : theme.textSub,
                  cursor: commentText.trim() ? "pointer" : "not-allowed",
                }}
              >
                Post →
              </button>
            </div>
          </div>
        </div>
        </>
    )
}