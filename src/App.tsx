import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CommunityFeed } from './components/CommunityFeed';
import { BotanicalArchive } from './components/BotanicalArchive';
import { BotanicalClinic } from './components/BotanicalClinic';
import { MyGardenCard } from './components/MyGardenCard';
import { PostDetailModal } from './components/PostDetailModal';
import { CreatePostModal } from './components/CreatePostModal';
import { AiPlantLibrarian } from './components/AiPlantLibrarian';
import { INITIAL_POSTS, INITIAL_MY_GARDEN } from './data/initialData';
import { CategoryType, GardenJournalItem, Post } from './types';
import { Sprout, MessageCircle, BookOpen, ShieldCheck, Heart, Sparkles } from 'lucide-react';

const STORAGE_POSTS_KEY = 'green_library_posts_v1';
const STORAGE_GARDEN_KEY = 'green_library_garden_v1';

export default function App() {
  const [activeTab, setActiveTab] = useState<'community' | 'archive' | 'clinic' | 'mygarden'>('community');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Persistence for community posts
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem(STORAGE_POSTS_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved posts:', e);
      }
    }
    return INITIAL_POSTS;
  });

  // Persistence for user's garden journal
  const [gardenItems, setGardenItems] = useState<GardenJournalItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_GARDEN_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved garden:', e);
      }
    }
    return INITIAL_MY_GARDEN;
  });

  // Modals state
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isLibrarianOpen, setIsLibrarianOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_POSTS_KEY, JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_GARDEN_KEY, JSON.stringify(gardenItems));
  }, [gardenItems]);

  // Keep selectedPost in sync when liking/bookmarking
  const currentSelectedPost = selectedPost
    ? posts.find(p => p.id === selectedPost.id) || selectedPost
    : null;

  // Toggle Like
  const handleToggleLike = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const liked = !p.likedByMe;
          return {
            ...p,
            likedByMe: liked,
            likesCount: liked ? p.likesCount + 1 : Math.max(0, p.likesCount - 1),
          };
        }
        return p;
      })
    );
  };

  // Toggle Bookmark
  const handleToggleBookmark = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const bookmarked = !p.bookmarkedByMe;
          return {
            ...p,
            bookmarkedByMe: bookmarked,
            bookmarksCount: bookmarked ? p.bookmarksCount + 1 : Math.max(0, p.bookmarksCount - 1),
          };
        }
        return p;
      })
    );
  };

  // Add Comment
  const handleAddComment = (postId: string, commentText: string) => {
    const newComment = {
      id: `c-${Date.now()}`,
      author: '서재 방문자',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      authorRole: '그린 라이브러리 회원',
      content: commentText,
      createdAt: '방금 전',
      likes: 0,
    };

    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          return {
            ...p,
            comments: [newComment, ...p.comments],
          };
        }
        return p;
      })
    );
  };

  // Submit New Post
  const handleAddNewPost = (newPost: Post) => {
    setPosts(prev => [newPost, ...prev]);
    setActiveTab('community');
  };

  // Water plant in My Garden
  const handleWaterPlant = (plantId: string) => {
    const todayStr = new Date().toISOString().split('T')[0].replace(/-/g, '.');
    setGardenItems(prev =>
      prev.map(item => {
        if (item.id === plantId) {
          return {
            ...item,
            lastWatered: todayStr,
          };
        }
        return item;
      })
    );
  };

  // Add item to My Garden
  const handleAddGardenItem = (item: GardenJournalItem) => {
    setGardenItems(prev => [item, ...prev]);
  };

  // Remove item from My Garden
  const handleRemoveGardenItem = (plantId: string) => {
    setGardenItems(prev => prev.filter(item => item.id !== plantId));
  };

  const bookmarkedPosts = posts.filter(p => p.bookmarkedByMe);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#243026] flex flex-col font-serif selection:bg-[#2c3e2d] selection:text-white">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        savedCount={bookmarkedPosts.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'community' && (
          <CommunityFeed
            posts={posts}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            onSelectPost={(post) => setSelectedPost(post)}
            onToggleLike={handleToggleLike}
            onToggleBookmark={handleToggleBookmark}
            onOpenCreateModal={() => setIsCreateModalOpen(true)}
          />
        )}

        {activeTab === 'archive' && (
          <BotanicalArchive
            onSelectCategory={(cat) => setSelectedCategory(cat)}
          />
        )}

        {activeTab === 'clinic' && (
          <BotanicalClinic />
        )}

        {activeTab === 'mygarden' && (
          <MyGardenCard
            gardenItems={gardenItems}
            bookmarkedPosts={bookmarkedPosts}
            onWaterPlant={handleWaterPlant}
            onAddGardenItem={handleAddGardenItem}
            onRemoveGardenItem={handleRemoveGardenItem}
            onSelectPost={(post) => setSelectedPost(post)}
          />
        )}
      </main>

      {/* Floating AI Librarian Consultation Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          id="floating-ai-librarian-btn"
          onClick={() => setIsLibrarianOpen(true)}
          className="group flex items-center gap-2.5 px-4 py-2.5 bg-[#ffffff] hover:bg-[#2c3e2d] text-[#2c3e2d] hover:text-[#ffffff] rounded-full shadow-md border border-[#2c3e2d] transition-all hover:scale-105 active:scale-95"
        >
          <div className="w-6 h-6 rounded-full bg-[#2c3e2d] group-hover:bg-[#ffffff] text-[#ffffff] group-hover:text-[#2c3e2d] flex items-center justify-center transition-colors">
            <Sprout className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-serif font-semibold pr-1">
            사서에게 식물 질문하기
          </span>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2c3e2d] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2c3e2d]"></span>
          </span>
        </button>
      </div>

      {/* Modals */}
      {currentSelectedPost && (
        <PostDetailModal
          post={currentSelectedPost}
          onClose={() => setSelectedPost(null)}
          onToggleLike={handleToggleLike}
          onToggleBookmark={handleToggleBookmark}
          onAddComment={handleAddComment}
        />
      )}

      {isCreateModalOpen && (
        <CreatePostModal
          onClose={() => setIsCreateModalOpen(false)}
          onSubmitPost={handleAddNewPost}
        />
      )}

      <AiPlantLibrarian
        isOpen={isLibrarianOpen}
        onClose={() => setIsLibrarianOpen(false)}
      />

      {/* Library Footer */}
      <footer className="bg-[#ffffff] text-[#556057] border-t border-[#e2ded5] py-10 mt-16 font-serif">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          
          <div className="space-y-2 md:col-span-2">
            <div className="flex items-center gap-2 text-[#243026] text-lg font-bold">
              <Sprout className="w-5 h-5 text-[#2c3e2d]" />
              <span>Green Library (그린 라이브러리)</span>
            </div>
            <p className="text-[#68736a] leading-relaxed max-w-md">
              식물과 꽃, 테라리움의 아름다움을 서재의 고요함 속에 기록하고 나누는 식물 애호가들의 커뮤니티 도서관입니다. 자연과 더불어 머무는 당신의 공간을 응원합니다.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-[#243026] text-sm">열람실 안내</h4>
            <ul className="space-y-1.5 text-[#68736a]">
              <li>제1열람실: 열대 관엽 및 공기정화 서가</li>
              <li>제2열람실: 사계절 플로럴 & 절화 컬렉션</li>
              <li>제3열람실: 밀폐형 비바리움 & 글라스 생태</li>
              <li>상설 코너: 식물 응급 처방전 클리닉</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-[#243026] text-sm">서재 이용 수칙</h4>
            <p className="text-[#68736a] leading-relaxed">
              직접 가꾼 식물과 테라리움의 진솔한 사진을 공유해 주세요. 사서와 회원들의 따뜻한 조언으로 초록빛 서재를 풍성하게 채워갑니다.
            </p>
            <p className="text-[11px] text-[#909891] pt-2">
              © 2026 Green Library. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
