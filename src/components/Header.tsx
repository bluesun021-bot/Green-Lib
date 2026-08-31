import React from 'react';
import { BookOpen, Sprout, PlusCircle, Search, Library, Flower2, ShieldAlert } from 'lucide-react';
import { CategoryType } from '../types';

interface HeaderProps {
  activeTab: 'community' | 'archive' | 'clinic' | 'mygarden';
  setActiveTab: (tab: 'community' | 'archive' | 'clinic' | 'mygarden') => void;
  onOpenCreateModal: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: CategoryType;
  setSelectedCategory: (cat: CategoryType) => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenCreateModal,
  searchQuery,
  setSearchQuery,
  savedCount,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#ffffff] text-[#243026] border-b border-[#e5e2da] shadow-xs">
      {/* Top subtle archival status bar */}
      <div className="bg-[#faf9f6] text-[#556057] text-[10px] uppercase tracking-[0.2em] py-1.5 px-4 sm:px-8 border-b border-[#e5e2da]">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2 font-serif">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#2c3e2d]"></span>
            <span>The Botanical Archive · Green Library Curator Station</span>
          </div>
          <div className="flex items-center gap-4 text-[10px] tracking-[0.15em] text-[#788279]">
            <span>Reading Room: 09:00 — 21:00</span>
            <span>·</span>
            <span>Temp: 22.5°C</span>
            <span>·</span>
            <span>Humidity: 58%</span>
          </div>
        </div>
      </div>

      {/* Main Brand & Action Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div 
            id="brand-logo-btn"
            onClick={() => setActiveTab('community')}
            className="flex items-center gap-3.5 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 bg-[#2c3e2d] text-[#ffffff] border border-[#2c3e2d] flex items-center justify-center shadow-xs group-hover:bg-[#3d553e] transition-colors rounded-sm">
              <Sprout className="w-5 h-5 text-[#faf9f6]" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#788279] block font-serif">
                The Botanical Archive
              </span>
              <div className="flex items-baseline gap-2">
                <h1 className="text-2xl font-light tracking-tight font-serif text-[#243026]">
                  GREEN LIBRARY
                </h1>
                <span className="text-[11px] px-2 py-0.5 border border-[#e5e2da] text-[#556057] font-serif italic bg-[#faf9f6]">
                  그린 라이브러리
                </span>
              </div>
            </div>
          </div>

          {/* Search bar with clean minimalist styling */}
          <div className="w-full md:w-80 relative">
            <input
              id="library-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="식물명, 테라리움, 꽃 종류, 관리 팁 검색..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-[#ffffff] text-[#243026] placeholder-[#909891] border border-[#e5e2da] focus:border-[#2c3e2d] focus:outline-none transition-all font-serif"
            />
            <Search className="w-4 h-4 text-[#788279] absolute left-3 top-2.5" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-2 text-xs text-[#788279] hover:text-[#243026] px-1"
              >
                ✕
              </button>
            )}
          </div>

          {/* Action button */}
          <div className="flex items-center gap-2.5 w-full md:w-auto justify-between md:justify-end">
            <button
              id="open-create-post-btn"
              onClick={onOpenCreateModal}
              className="flex items-center gap-2 px-4 py-2 bg-[#2c3e2d] hover:bg-[#3d553e] text-[#ffffff] text-xs uppercase tracking-wider font-serif border border-[#2c3e2d] shadow-xs transition-all active:scale-95 rounded-sm"
            >
              <PlusCircle className="w-4 h-4" />
              <span>사진 & 기록 등록</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-6 sm:gap-8 mt-4 pt-2.5 border-t border-[#f0eee6] overflow-x-auto no-scrollbar text-xs sm:text-sm uppercase tracking-wider font-serif">
          <button
            id="tab-community-btn"
            onClick={() => setActiveTab('community')}
            className={`flex items-center gap-2 pb-2 transition-all whitespace-nowrap ${
              activeTab === 'community'
                ? 'border-b-2 border-[#2c3e2d] text-[#243026] font-bold opacity-100'
                : 'text-[#68736a] hover:text-[#243026] border-b-2 border-transparent'
            }`}
          >
            <Library className="w-4 h-4" />
            <span>Reading Room (열람실 피드)</span>
          </button>

          <button
            id="tab-archive-btn"
            onClick={() => setActiveTab('archive')}
            className={`flex items-center gap-2 pb-2 transition-all whitespace-nowrap ${
              activeTab === 'archive'
                ? 'border-b-2 border-[#2c3e2d] text-[#243026] font-bold opacity-100'
                : 'text-[#68736a] hover:text-[#243026] border-b-2 border-transparent'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Specimen Index (식물 서가)</span>
          </button>

          <button
            id="tab-clinic-btn"
            onClick={() => setActiveTab('clinic')}
            className={`flex items-center gap-2 pb-2 transition-all whitespace-nowrap ${
              activeTab === 'clinic'
                ? 'border-b-2 border-[#2c3e2d] text-[#243026] font-bold opacity-100'
                : 'text-[#68736a] hover:text-[#243026] border-b-2 border-transparent'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Apothecary Clinic (처방전)</span>
          </button>

          <button
            id="tab-mygarden-btn"
            onClick={() => setActiveTab('mygarden')}
            className={`flex items-center gap-2 pb-2 transition-all whitespace-nowrap ${
              activeTab === 'mygarden'
                ? 'border-b-2 border-[#2c3e2d] text-[#243026] font-bold opacity-100'
                : 'text-[#68736a] hover:text-[#243026] border-b-2 border-transparent'
            }`}
          >
            <Flower2 className="w-4 h-4" />
            <span>Borrower Ledger (나의 정원)</span>
            {savedCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 bg-[#2c3e2d] text-[#ffffff] text-[10px] font-mono rounded-xs">
                {savedCount}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
};
