import React, { useState } from 'react';
import { 
  X, 
  Heart, 
  Bookmark, 
  Share2, 
  Sun, 
  Droplets, 
  Lightbulb, 
  Send, 
  MessageSquare,
  CheckCircle2
} from 'lucide-react';
import { Post } from '../types';

interface PostDetailModalProps {
  post: Post;
  onClose: () => void;
  onToggleLike: (postId: string) => void;
  onToggleBookmark: (postId: string) => void;
  onAddComment: (postId: string, commentText: string) => void;
}

export const PostDetailModal: React.FC<PostDetailModalProps> = ({
  post,
  onClose,
  onToggleLike,
  onToggleBookmark,
  onAddComment,
}) => {
  const [newCommentText, setNewCommentText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentText.trim()) return;
    onAddComment(post.id, newCommentText.trim());
    setNewCommentText('');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin} - [Green Library] ${post.plantName}: ${post.title}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#2c3e2d]/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6 font-serif">
      <div 
        className="bg-[#f8f5f2] w-full max-w-4xl border border-[#2c3e2d] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#2c3e2d] text-[#f8f5f2] px-5 py-3.5 flex items-center justify-between border-b border-[#2c3e2d]">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#f8f5f2] px-2 py-0.5 bg-[#3d553e] border border-[#f8f5f2]/40">
              {post.catalogNo}
            </span>
            <span className="text-xs uppercase tracking-wider text-[#f8f5f2]">
              {post.categoryLabel}
            </span>
            <span className="text-xs opacity-60">·</span>
            <span className="text-xs text-[#f8f5f2]/80">
              {post.spaceType}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="p-1.5 text-[#f8f5f2]/80 hover:text-[#f8f5f2] hover:bg-[#3d553e] transition-colors"
              title="공유 링크 복사"
            >
              {copied ? <CheckCircle2 className="w-4 h-4 text-[#97D4A2]" /> : <Share2 className="w-4 h-4 text-[#f8f5f2]" />}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#f8f5f2]/80 hover:text-[#f8f5f2] hover:bg-[#3d553e] transition-colors"
            >
              <X className="w-5 h-5 text-[#f8f5f2]" />
            </button>
          </div>
        </div>

        {/* Modal Content Scrollable Area */}
        <div className="overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#2c3e2d]">
          
          {/* Left Column: Big Image & Care Quick Stats */}
          <div className="md:col-span-6 p-5 sm:p-6 bg-[#f1ede8] flex flex-col justify-between space-y-5 text-[#2c3e2d]">
            <div className="space-y-4">
              {/* Photo Frame */}
              <div className="overflow-hidden border border-[#2c3e2d] bg-white aspect-[4/3] relative">
                <img
                  src={post.imageUrl}
                  alt={post.plantName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Plant Identity Plaque */}
              <div className="bg-[#e8e4de] p-4 border border-[#2c3e2d] space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-[#2c3e2d]">{post.plantName}</h4>
                    {post.scientificName && (
                      <p className="text-xs italic opacity-70">{post.scientificName}</p>
                    )}
                  </div>
                  <span className="text-xs px-2 py-0.5 border border-[#2c3e2d] bg-[#f8f5f2] text-[#2c3e2d]">
                    난이도: {post.difficulty}
                  </span>
                </div>

                {/* Care specs matrix */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#2c3e2d]/30 text-xs">
                  <div className="flex items-center gap-1.5 bg-[#f8f5f2] p-2 border border-[#2c3e2d]/60">
                    <Sun className="w-4 h-4 text-[#2c3e2d] shrink-0" />
                    <div>
                      <span className="text-[10px] opacity-70 block">일조 환경</span>
                      <span className="font-bold">{post.sunlightLevel}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#f8f5f2] p-2 border border-[#2c3e2d]/60">
                    <Droplets className="w-4 h-4 text-[#2c3e2d] shrink-0" />
                    <div>
                      <span className="text-[10px] opacity-70 block">물주기 주기</span>
                      <span className="font-bold">{post.waterCycle}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Librarian Care Tip Callout */}
              {post.careTipSnippet && (
                <div className="bg-[#e8e4de] p-4 border border-[#2c3e2d] space-y-1.5 text-xs text-[#2c3e2d]">
                  <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                    <Lightbulb className="w-4 h-4" />
                    <span>사서의 관리 팁 메모</span>
                  </div>
                  <p className="leading-relaxed opacity-90">
                    “{post.careTipSnippet}”
                  </p>
                </div>
              )}
            </div>

            {/* Author note & Like/Bookmark buttons */}
            <div className="pt-4 border-t border-[#2c3e2d]/30 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full object-cover border border-[#2c3e2d]"
                />
                <div>
                  <div className="font-bold flex items-center gap-1.5">
                    <span>{post.author.name}</span>
                    <span className="text-[10px] px-1.5 py-0.2 border border-[#2c3e2d] bg-[#f8f5f2]">
                      {post.author.badge}
                    </span>
                  </div>
                  <span className="text-[10px] opacity-70">{post.createdAt} 기록</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleLike(post.id)}
                  className={`flex items-center gap-1 px-3 py-1.5 border border-[#2c3e2d] transition-all text-xs ${
                    post.likedByMe
                      ? 'bg-[#2c3e2d] text-[#f8f5f2]'
                      : 'bg-[#f8f5f2] text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  <Heart className={`w-3.5 h-3.5 ${post.likedByMe ? 'fill-current' : ''}`} />
                  <span>{post.likesCount}</span>
                </button>
                <button
                  onClick={() => onToggleBookmark(post.id)}
                  className={`flex items-center gap-1 px-3 py-1.5 border border-[#2c3e2d] transition-all text-xs ${
                    post.bookmarkedByMe
                      ? 'bg-[#2c3e2d] text-[#f8f5f2]'
                      : 'bg-[#f8f5f2] text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${post.bookmarkedByMe ? 'fill-current' : ''}`} />
                  <span>{post.bookmarkedByMe ? '보관됨' : '서재 보관'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Full Story & Interactive Discussion */}
          <div className="md:col-span-6 p-5 sm:p-6 flex flex-col justify-between space-y-6 bg-[#f8f5f2] text-[#2c3e2d]">
            <div className="space-y-4">
              {/* Title & Story */}
              <div>
                <h2 className="text-xl sm:text-2xl font-bold leading-snug">
                  {post.title}
                </h2>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {post.careTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2 py-0.5 bg-[#e8e4de] border border-[#2c3e2d]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Story text */}
              <div className="bg-[#e8e4de] p-4 border border-[#2c3e2d] text-sm leading-relaxed space-y-2">
                <p className="whitespace-pre-line">{post.content}</p>
              </div>

              {/* Comments Section Header */}
              <div className="pt-2 border-t border-[#2c3e2d]/30">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-sm font-bold flex items-center gap-1.5 uppercase tracking-wider">
                    <MessageSquare className="w-4 h-4" />
                    <span>서재 독서록 & 나눔 댓글 ({post.comments.length})</span>
                  </h4>
                </div>

                {/* Comment list */}
                <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
                  {post.comments.length === 0 ? (
                    <div className="p-4 text-center text-xs opacity-70 bg-[#e8e4de] border border-[#2c3e2d]">
                      아직 등록된 서재 독서평이 없습니다. 첫 번째 이야기를 남겨보세요!
                    </div>
                  ) : (
                    post.comments.map(c => (
                      <div key={c.id} className="bg-[#e8e4de] p-3 border border-[#2c3e2d] space-y-1 text-xs">
                        <div className="flex items-center justify-between opacity-80">
                          <div className="flex items-center gap-1.5">
                            <img
                              src={c.authorAvatar}
                              alt={c.author}
                              referrerPolicy="no-referrer"
                              className="w-4 h-4 rounded-full object-cover border border-[#2c3e2d]"
                            />
                            <span className="font-bold text-[#2c3e2d]">{c.author}</span>
                            {c.authorRole && (
                              <span className="text-[10px] px-1 py-0.2 bg-[#f8f5f2] border border-[#2c3e2d] text-[#2c3e2d]">
                                {c.authorRole}
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] font-mono">{c.createdAt}</span>
                        </div>
                        <p className="pl-5 leading-relaxed">
                          {c.content}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Comment Form */}
            <form onSubmit={handleSubmitComment} className="pt-3 border-t border-[#2c3e2d]/30 flex gap-2">
              <input
                type="text"
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                placeholder="식물 관리 질문이나 따뜻한 감상평을 남겨주세요..."
                className="flex-1 px-3.5 py-2 text-xs bg-[#e8e4de] border border-[#2c3e2d] focus:outline-none focus:bg-[#f8f5f2] text-[#2c3e2d] placeholder-[#2c3e2d]/50"
              />
              <button
                type="submit"
                disabled={!newCommentText.trim()}
                className="px-4 py-2 bg-[#2c3e2d] hover:bg-[#3d553e] disabled:opacity-50 text-[#f8f5f2] border border-[#2c3e2d] text-xs font-bold flex items-center gap-1 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>등록</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
