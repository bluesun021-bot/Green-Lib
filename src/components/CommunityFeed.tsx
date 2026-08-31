import React, { useState } from 'react';
import { 
  Heart, 
  Bookmark, 
  MessageSquare, 
  Sun, 
  Droplets, 
  Sparkles, 
  Clock, 
  MapPin, 
  Share2, 
  Plus, 
  BookOpen, 
  Leaf, 
  Lightbulb,
  CheckCircle2,
  SlidersHorizontal,
  Compass
} from 'lucide-react';
import { CategoryType, Post } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CommunityFeedProps {
  posts: Post[];
  selectedCategory: CategoryType;
  setSelectedCategory: (cat: CategoryType) => void;
  searchQuery: string;
  onSelectPost: (post: Post) => void;
  onToggleLike: (postId: string) => void;
  onToggleBookmark: (postId: string) => void;
  onOpenCreateModal: () => void;
  onOpenArchiveDetail?: (archiveId: string) => void;
}

export const CommunityFeed: React.FC<CommunityFeedProps> = ({
  posts,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  onSelectPost,
  onToggleLike,
  onToggleBookmark,
  onOpenCreateModal,
}) => {
  const [selectedSpace, setSelectedSpace] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'popular' | 'curated'>('latest');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  // Filter posts
  const filteredPosts = posts.filter(post => {
    // Category filter
    if (selectedCategory !== 'all' && post.category !== selectedCategory) {
      return false;
    }
    // Space filter
    if (selectedSpace !== 'all' && post.spaceType !== selectedSpace) {
      return false;
    }
    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = post.title.toLowerCase().includes(q);
      const matchPlant = post.plantName.toLowerCase().includes(q);
      const matchContent = post.content.toLowerCase().includes(q);
      const matchSci = post.scientificName?.toLowerCase().includes(q) || false;
      const matchTags = post.careTags.some(t => t.toLowerCase().includes(q));
      const matchAuthor = post.author.name.toLowerCase().includes(q);
      if (!matchTitle && !matchPlant && !matchContent && !matchSci && !matchTags && !matchAuthor) {
        return false;
      }
    }
    return true;
  });

  // Sort posts
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'popular') {
      return (b.likesCount + b.bookmarksCount * 2) - (a.likesCount + a.bookmarksCount * 2);
    }
    if (sortBy === 'curated') {
      return b.bookmarksCount - a.bookmarksCount;
    }
    return 0; // Default order is already recent
  });

  const handleShare = (e: React.MouseEvent, post: Post) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin} - [Green Library] ${post.plantName}: ${post.title}`);
    setCopiedPostId(post.id);
    setTimeout(() => setCopiedPostId(null), 2000);
  };

  const getCategoryBadgeClass = (category: 'plant' | 'flower' | 'terrarium') => {
    switch (category) {
      case 'plant':
        return 'border-[#2c3e2d] bg-[#f8f5f2] text-[#2c3e2d]';
      case 'flower':
        return 'border-[#2c3e2d] bg-[#f8f5f2] text-[#2c3e2d]';
      case 'terrarium':
        return 'border-[#2c3e2d] bg-[#f8f5f2] text-[#2c3e2d]';
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Editorial Main Split: Section Header & Side Overview */}
      <div className="flex flex-col lg:flex-row gap-8 items-stretch">
        
        {/* Main Feed Container */}
        <div className="flex-1 space-y-6">
          
          {/* Section Header with Artistic Flair styling */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#2c3e2d] pb-4 gap-2">
            <div>
              <span className="text-[10px] uppercase tracking-[0.3em] opacity-60 block font-serif">
                Shelf No. 04 / Photography Section
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif italic text-[#2c3e2d]">
                Community Acquisitions & Botanical Records
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-tighter opacity-70 font-mono">
                {sortedPosts.length} Specimen Entries
              </span>
              <button
                onClick={onOpenCreateModal}
                className="px-3 py-1 border border-[#2c3e2d] bg-[#2c3e2d] text-[#f8f5f2] hover:bg-[#3d553e] transition-colors text-xs font-serif flex items-center gap-1.5 shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>기록 등록</span>
              </button>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="bg-[#f1ede8] border border-[#2c3e2d] p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              
              {/* Category Shelves */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                <span className="text-xs uppercase tracking-widest font-serif font-bold text-[#2c3e2d] opacity-70 mr-1 whitespace-nowrap">
                  Index:
                </span>
                <button
                  id="filter-cat-all"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1 border border-[#2c3e2d] rounded-full text-xs font-serif transition-colors whitespace-nowrap ${
                    selectedCategory === 'all'
                      ? 'bg-[#2c3e2d] text-[#f8f5f2]'
                      : 'bg-transparent text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  All Entries ({posts.length})
                </button>
                <button
                  id="filter-cat-plant"
                  onClick={() => setSelectedCategory('plant')}
                  className={`px-3 py-1 border border-[#2c3e2d] rounded-full text-xs font-serif transition-colors whitespace-nowrap ${
                    selectedCategory === 'plant'
                      ? 'bg-[#2c3e2d] text-[#f8f5f2]'
                      : 'bg-transparent text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  관엽식물 ({posts.filter(p => p.category === 'plant').length})
                </button>
                <button
                  id="filter-cat-flower"
                  onClick={() => setSelectedCategory('flower')}
                  className={`px-3 py-1 border border-[#2c3e2d] rounded-full text-xs font-serif transition-colors whitespace-nowrap ${
                    selectedCategory === 'flower'
                      ? 'bg-[#2c3e2d] text-[#f8f5f2]'
                      : 'bg-transparent text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  꽃·절화 ({posts.filter(p => p.category === 'flower').length})
                </button>
                <button
                  id="filter-cat-terrarium"
                  onClick={() => setSelectedCategory('terrarium')}
                  className={`px-3 py-1 border border-[#2c3e2d] rounded-full text-xs font-serif transition-colors whitespace-nowrap ${
                    selectedCategory === 'terrarium'
                      ? 'bg-[#2c3e2d] text-[#f8f5f2]'
                      : 'bg-transparent text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  테라리움 ({posts.filter(p => p.category === 'terrarium').length})
                </button>
              </div>

              {/* Sorting */}
              <div className="flex items-center gap-1.5 text-xs font-serif self-end sm:self-auto">
                <button
                  onClick={() => setSortBy('latest')}
                  className={`px-2.5 py-0.5 border border-[#2c3e2d] transition-all ${
                    sortBy === 'latest' ? 'bg-[#2c3e2d] text-[#f8f5f2]' : 'bg-transparent text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  Latest
                </button>
                <button
                  onClick={() => setSortBy('popular')}
                  className={`px-2.5 py-0.5 border border-[#2c3e2d] transition-all ${
                    sortBy === 'popular' ? 'bg-[#2c3e2d] text-[#f8f5f2]' : 'bg-transparent text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  Popular
                </button>
                <button
                  onClick={() => setSortBy('curated')}
                  className={`px-2.5 py-0.5 border border-[#2c3e2d] transition-all ${
                    sortBy === 'curated' ? 'bg-[#2c3e2d] text-[#f8f5f2]' : 'bg-transparent text-[#2c3e2d] hover:bg-[#e8e4de]'
                  }`}
                >
                  Curated
                </button>
              </div>
            </div>

            {/* Space Filter bar */}
            <div className="flex items-center gap-2 pt-2 border-t border-[#2c3e2d]/20 overflow-x-auto text-xs font-serif">
              <span className="opacity-60 flex items-center gap-1 whitespace-nowrap">
                <MapPin className="w-3.5 h-3.5" />
                식재 공간:
              </span>
              {['all', '서재 책상', '거실 창가', '베란다 정원', '식탁 위'].map(space => (
                <button
                  key={space}
                  onClick={() => setSelectedSpace(space)}
                  className={`px-2 py-0.5 border border-[#2c3e2d]/40 transition-colors whitespace-nowrap ${
                    selectedSpace === space
                      ? 'bg-[#2c3e2d] text-[#f8f5f2] border-[#2c3e2d]'
                      : 'hover:bg-[#e8e4de] opacity-80'
                  }`}
                >
                  {space === 'all' ? '모든 공간' : space}
                </button>
              ))}
            </div>
          </div>

          {/* Empty State */}
          {sortedPosts.length === 0 && (
            <div className="p-12 text-center bg-[#e8e4de] border border-[#2c3e2d] space-y-4">
              <BookOpen className="w-8 h-8 mx-auto text-[#2c3e2d] opacity-50" />
              <h3 className="text-base font-serif italic text-[#2c3e2d]">
                No botanical entries found matching the query.
              </h3>
              <p className="text-xs text-[#2c3e2d] opacity-70">
                검색 조건을 변경하시거나 전체 서가로 돌아가세요.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedSpace('all');
                }}
                className="px-4 py-1.5 border border-[#2c3e2d] bg-[#2c3e2d] text-[#f8f5f2] text-xs font-serif hover:bg-[#3d553e]"
              >
                전체 서가 복귀
              </button>
            </div>
          )}

          {/* Main Grid: Artistic Flair Archival Specimen Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
              {sortedPosts.map(post => (
                <motion.article
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  key={post.id}
                  id={`post-card-${post.id}`}
                  onClick={() => onSelectPost(post)}
                  className="relative group bg-[#e8e4de] border border-[#2c3e2d] p-4 flex flex-col justify-between cursor-pointer archival-plate-hover transition-all duration-200"
                >
                  <div>
                    {/* Photo Plate Frame */}
                    <div className="relative aspect-[4/3] bg-[#2c3e2d] mb-3 overflow-hidden border border-[#2c3e2d]">
                      <img
                        src={post.imageUrl}
                        alt={post.plantName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                      />
                      
                      {/* Top Specimen badge */}
                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-[#f8f5f2] text-[#2c3e2d] text-[10px] font-mono border border-[#2c3e2d] shadow-xs">
                          {post.catalogNo}
                        </span>
                        <span className="px-2 py-0.5 bg-[#2c3e2d] text-[#f8f5f2] text-[10px] font-serif uppercase tracking-wider border border-[#f8f5f2]/40">
                          {post.categoryLabel}
                        </span>
                      </div>

                      {/* Location marker */}
                      <div className="absolute bottom-2.5 left-2.5">
                        <span className="px-2 py-0.5 bg-[#f8f5f2]/90 text-[#2c3e2d] text-[10px] font-serif flex items-center gap-1 border border-[#2c3e2d]">
                          <MapPin className="w-3 h-3 text-[#2c3e2d]" />
                          {post.spaceType}
                        </span>
                      </div>

                      {/* Share button */}
                      <button
                        onClick={(e) => handleShare(e, post)}
                        title="기록 링크 복사"
                        className="absolute top-2.5 right-2.5 p-1.5 bg-[#f8f5f2] text-[#2c3e2d] border border-[#2c3e2d] hover:bg-[#2c3e2d] hover:text-[#f8f5f2] transition-colors"
                      >
                        {copiedPostId === post.id ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#2c3e2d]" />
                        ) : (
                          <Share2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    {/* Specimen Header & Title */}
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="text-[10px] opacity-60 font-mono tracking-tight text-[#2c3e2d]">
                          Ref. {post.catalogNo} · {post.plantName}
                        </p>
                        <h3 className="font-bold font-serif text-base text-[#2c3e2d] leading-snug group-hover:underline">
                          {post.title}
                        </h3>
                        {post.scientificName && (
                          <p className="text-[11px] italic font-serif opacity-70 text-[#2c3e2d]">
                            {post.scientificName}
                          </p>
                        )}
                      </div>
                      <span className="text-[10px] italic font-serif opacity-80 whitespace-nowrap text-[#2c3e2d]">
                        by {post.author.name}
                      </span>
                    </div>

                    {/* Body Content Snippet */}
                    <p className="text-xs text-[#2c3e2d] leading-relaxed line-clamp-2 mb-3 font-serif opacity-85">
                      {post.content}
                    </p>

                    {/* Specifications Box */}
                    <div className="border border-[#2c3e2d]/30 bg-[#f8f5f2] p-2.5 mb-3 text-[11px] font-serif text-[#2c3e2d] space-y-1.5">
                      <div className="grid grid-cols-3 gap-1">
                        <div className="flex items-center gap-1">
                          <Sun className="w-3 h-3 text-[#2c3e2d] shrink-0" />
                          <span className="truncate">{post.sunlightLevel}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Droplets className="w-3 h-3 text-[#2c3e2d] shrink-0" />
                          <span className="truncate">{post.waterCycle}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#2c3e2d] shrink-0" />
                          <span className="truncate">{post.growthPeriod || '적응 중'}</span>
                        </div>
                      </div>

                      {post.careTipSnippet && (
                        <div className="pt-1.5 border-t border-[#2c3e2d]/20 text-[11px] flex items-start gap-1">
                          <Lightbulb className="w-3 h-3 text-[#2c3e2d] shrink-0 mt-0.5" />
                          <p className="line-clamp-1 italic opacity-90">
                            <span className="font-bold not-italic">사서 조언:</span> {post.careTipSnippet}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-3">
                      {post.careTags.slice(0, 3).map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] px-2 py-0.5 border border-[#2c3e2d]/30 bg-[#f1ede8] text-[#2c3e2d] font-serif"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2.5 border-t border-[#2c3e2d]/30 flex items-center justify-between text-xs font-serif text-[#2c3e2d]">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleLike(post.id);
                          }}
                          className={`flex items-center gap-1 px-2 py-0.5 border transition-colors ${
                            post.likedByMe
                              ? 'border-[#2c3e2d] bg-[#2c3e2d] text-[#f8f5f2]'
                              : 'border-[#2c3e2d]/40 hover:border-[#2c3e2d]'
                          }`}
                        >
                          <Heart className={`w-3 h-3 ${post.likedByMe ? 'fill-current' : ''}`} />
                          <span>{post.likesCount}</span>
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleBookmark(post.id);
                          }}
                          className={`flex items-center gap-1 px-2 py-0.5 border transition-colors ${
                            post.bookmarkedByMe
                              ? 'border-[#2c3e2d] bg-[#2c3e2d] text-[#f8f5f2]'
                              : 'border-[#2c3e2d]/40 hover:border-[#2c3e2d]'
                          }`}
                        >
                          <Bookmark className={`w-3 h-3 ${post.bookmarkedByMe ? 'fill-current' : ''}`} />
                          <span>{post.bookmarksCount}</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-1 text-[11px] opacity-70">
                        <MessageSquare className="w-3 h-3" />
                        <span>의견 {post.comments.length}</span>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Artistic Flair Curator Aside / Guide Bar */}
        <aside className="w-full lg:w-80 p-6 sm:p-7 flex flex-col gap-8 bg-[#f1ede8] border border-[#2c3e2d] h-fit">
          
          {/* Librarian's Guide */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold font-serif mb-4 border-b border-[#2c3e2d]/20 pb-1 text-[#2c3e2d]">
              Librarian's Guide
            </h4>
            <ul className="space-y-4 font-serif">
              <li 
                onClick={() => setSelectedCategory('plant')}
                className="group cursor-pointer border-b border-[#2c3e2d]/10 pb-2.5"
              >
                <span className="text-[10px] opacity-50 block font-mono">VOL. 01 · LIGHT & ORIENTATION</span>
                <p className="text-base leading-snug group-hover:underline text-[#2c3e2d]">
                  How to Catalog Sunlight in North-Facing Study Windows
                </p>
                <span className="text-[11px] opacity-60 block mt-0.5">북향 서재 창가의 은은한 투과광 활용법</span>
              </li>
              <li 
                onClick={() => setSelectedCategory('terrarium')}
                className="group cursor-pointer border-b border-[#2c3e2d]/10 pb-2.5"
              >
                <span className="text-[10px] opacity-50 block font-mono">VOL. 02 · GLASS ECOSYSTEMS</span>
                <p className="text-base leading-snug group-hover:underline text-[#2c3e2d]">
                  Moisture Levels: The Paper-Thin Balance in Glass
                </p>
                <span className="text-[11px] opacity-60 block mt-0.5">밀폐형 테라리움의 수분 순환과 결로 관리</span>
              </li>
              <li 
                onClick={() => setSelectedCategory('flower')}
                className="group cursor-pointer border-b border-[#2c3e2d]/10 pb-2.5"
              >
                <span className="text-[10px] opacity-50 block font-mono">VOL. 03 · STEM HYDRATION</span>
                <p className="text-base leading-snug group-hover:underline text-[#2c3e2d]">
                  Restoring Wilted Spines: Cut Flower Recovery Protocol
                </p>
                <span className="text-[11px] opacity-60 block mt-0.5">시든 절화의 물관 재개방 및 열탕 처리법</span>
              </li>
            </ul>
          </div>

          {/* Index by Botanical Classification */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold font-serif mb-4 border-b border-[#2c3e2d]/20 pb-1 text-[#2c3e2d]">
              Index by Type
            </h4>
            <div className="flex flex-wrap gap-2 font-serif">
              <span 
                onClick={() => setSelectedCategory('plant')}
                className="px-3 py-1 border border-[#2c3e2d] rounded-full text-xs hover:bg-[#2c3e2d] hover:text-[#f8f5f2] transition-colors cursor-pointer"
              >
                Pteridophyta (고사리류)
              </span>
              <span 
                onClick={() => setSelectedCategory('plant')}
                className="px-3 py-1 border border-[#2c3e2d] rounded-full text-xs hover:bg-[#2c3e2d] hover:text-[#f8f5f2] transition-colors cursor-pointer"
              >
                Araceae (천남성과)
              </span>
              <span 
                onClick={() => setSelectedCategory('terrarium')}
                className="px-3 py-1 border border-[#2c3e2d] rounded-full text-xs hover:bg-[#2c3e2d] hover:text-[#f8f5f2] transition-colors cursor-pointer"
              >
                Glass-Enclosed (테라리움)
              </span>
              <span 
                onClick={() => setSelectedCategory('flower')}
                className="px-3 py-1 border border-[#2c3e2d] rounded-full text-xs hover:bg-[#2c3e2d] hover:text-[#f8f5f2] transition-colors cursor-pointer"
              >
                Seasonal Flora (절화)
              </span>
              <span 
                onClick={() => setSelectedCategory('plant')}
                className="px-3 py-1 border border-[#2c3e2d] rounded-full text-xs hover:bg-[#2c3e2d] hover:text-[#f8f5f2] transition-colors cursor-pointer"
              >
                Evergreen (상록 관엽)
              </span>
            </div>
          </div>

          {/* Quote Plate in Dashed Frame */}
          <div className="mt-auto p-4 border border-dashed border-[#2c3e2d]/40 rounded-sm bg-[#f8f5f2]">
            <p className="text-xs italic leading-relaxed font-serif opacity-80 text-[#2c3e2d]">
              "A room without plants is like a library without books—a soul seeking breath."
            </p>
            <p className="text-[10px] mt-2 font-bold uppercase tracking-wider font-serif text-[#2c3e2d]">
              — Chief Curator, Green Library Archive
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

