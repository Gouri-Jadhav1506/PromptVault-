import React, { useState } from 'react';
import { Star, MessageSquare, Send, User } from 'lucide-react';
import type { PromptComment } from '../../lib/types';

interface CommentSectionProps {
  promptId: string;
}

export default function CommentSection({ promptId }: CommentSectionProps) {
  const [comments, setComments] = useState<PromptComment[]>([
    {
      id: 'c-1',
      promptId,
      userName: 'Dev Lead',
      rating: 5,
      content: 'Saved our team at least 3 hours during code audit! The OWASP security breakdown is spot on.',
      createdAt: '2 days ago'
    },
    {
      id: 'c-2',
      promptId,
      userName: 'Creative Director',
      rating: 5,
      content: 'Works amazingly well with Claude 3.5 Sonnet. High quality structure!',
      createdAt: '4 days ago'
    }
  ]);

  const [newComment, setNewComment] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  React.useEffect(() => {
    fetch(`/api/comments?promptId=${promptId}`)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setComments(data);
        }
      })
      .catch(() => {});
  }, [promptId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const item: PromptComment = {
      id: 'c-' + Date.now(),
      promptId,
      userName: 'You (Community Member)',
      rating,
      content: newComment,
      createdAt: 'Just now'
    };

    setComments([item, ...comments]);

    fetch('/api/comments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        promptId,
        userName: 'You (Community Member)',
        content: newComment,
        rating
      })
    }).catch(() => {});

    setNewComment('');
  };

  return (
    <div className="glass-panel p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-[var(--border-main)] pb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-indigo-400" />
          <h3 className="font-heading text-lg font-bold text-[var(--text-main)]">Community Reviews & Discussions</h3>
        </div>
        <span className="text-xs text-[var(--text-muted)] font-semibold">{comments.length} Reviews</span>
      </div>

      {/* Post New Comment Form */}
      <form onSubmit={handleSubmit} className="space-y-3 bg-[var(--bg-surface)] p-4 rounded-xl border border-[var(--border-subtle)]">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[var(--text-muted)]">Your Rating:</span>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="p-1 transition-transform hover:scale-110"
              >
                <Star
                  className={`h-4 w-4 ${
                    (hoverRating || rating) >= star ? 'text-amber-400 fill-current' : 'text-[var(--text-dim)]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={3}
          placeholder="Share how this prompt worked for your workflow or share modifications..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="input-field py-2 text-sm resize-none"
        />

        <div className="flex justify-end">
          <button type="submit" className="btn btn-primary btn-sm">
            <Send className="h-3.5 w-3.5" />
            <span>Post Review</span>
          </button>
        </div>
      </form>

      {/* Comment List */}
      <div className="space-y-4 pt-2">
        {comments.map((c) => (
          <div key={c.id} className="border-b border-[var(--border-subtle)] pb-4 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-500/20 text-indigo-400 font-bold text-xs">
                  {c.userName.charAt(0)}
                </div>
                <span className="text-xs font-bold text-[var(--text-main)]">{c.userName}</span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="flex items-center text-amber-400">
                  {[...Array(c.rating)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <span className="text-[var(--text-muted)]">{c.createdAt}</span>
              </div>
            </div>
            <p className="text-xs text-[var(--text-muted)] leading-relaxed pl-9">
              {c.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
