import React, { useState } from 'react';
import { 
  BookOpen, 
  Leaf, 
  Droplets, 
  Sun, 
  Thermometer, 
  Search, 
  Sparkles, 
  Calendar, 
  HelpCircle,
  X,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { BotanicalArchiveItem, CategoryType } from '../types';
import { BOTANICAL_ARCHIVE } from '../data/initialData';

interface BotanicalArchiveProps {
  onSelectCategory?: (cat: CategoryType) => void;
}

export const BotanicalArchive: React.FC<BotanicalArchiveProps> = () => {
  const [selectedCat, setSelectedCat] = useState<'all' | 'plant' | 'flower' | 'terrarium'>('all');
  const [search, setSearch] = useState('');
  const [activeItem, setActiveItem] = useState<BotanicalArchiveItem | null>(null);

  const filteredArchive = BOTANICAL_ARCHIVE.filter(item => {
    if (selectedCat !== 'all' && item.category !== selectedCat) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchKr = item.nameKr.toLowerCase().includes(q);
      const matchSci = item.nameSci.toLowerCase().includes(q);
      const matchSumm = item.summary.toLowerCase().includes(q);
      const matchShelf = item.shelfRoom.toLowerCase().includes(q);
      if (!matchKr && !matchSci && !matchSumm && !matchShelf) return false;
    }
    return true;
  });

  return (
    <div className="space-y-8 font-serif">
      {/* Shelf Header Banner */}
      <div className="bg-[#ffffff] text-[#243026] p-6 md:p-8 border border-[#e5e2da] shadow-xs relative overflow-hidden">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#e5e2da] bg-[#faf9f6] text-[#556057] text-xs mb-3 uppercase tracking-widest rounded-xs">
            <BookOpen className="w-3.5 h-3.5 text-[#2c3e2d]" />
            <span>Specimen Index & Care Encyclopaedia</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-light tracking-tight text-[#243026] mb-2">
            Botanical Catalog Shelves (식물 서가 총람)
          </h2>
          <p className="text-sm text-[#68736a] leading-relaxed">
            정원사들과 식물학자들이 검증한 체계적인 수종별 돌봄 백과사전입니다. 햇빛 요구량, 계절별 관수법, 잎의 이상 징후 처방전을 서가에서 직접 확인하세요.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#ffffff] p-4 border border-[#e5e2da] flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar">
          <button
            onClick={() => setSelectedCat('all')}
            className={`px-3.5 py-1.5 border rounded-full text-xs transition-all whitespace-nowrap ${
              selectedCat === 'all'
                ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                : 'bg-transparent text-[#556057] border-[#e5e2da] hover:border-[#2c3e2d] hover:text-[#243026]'
            }`}
          >
            전체 서가 ({BOTANICAL_ARCHIVE.length})
          </button>
          <button
            onClick={() => setSelectedCat('plant')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 border rounded-full text-xs transition-all whitespace-nowrap ${
              selectedCat === 'plant'
                ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                : 'bg-transparent text-[#556057] border-[#e5e2da] hover:border-[#2c3e2d] hover:text-[#243026]'
            }`}
          >
            <Leaf className="w-3.5 h-3.5" />
            <span>제1열람실: 관엽식물</span>
          </button>
          <button
            onClick={() => setSelectedCat('flower')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 border rounded-full text-xs transition-all whitespace-nowrap ${
              selectedCat === 'flower'
                ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                : 'bg-transparent text-[#556057] border-[#e5e2da] hover:border-[#2c3e2d] hover:text-[#243026]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>제2열람실: 절화·꽃</span>
          </button>
          <button
            onClick={() => setSelectedCat('terrarium')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 border rounded-full text-xs transition-all whitespace-nowrap ${
              selectedCat === 'terrarium'
                ? 'bg-[#2c3e2d] text-[#ffffff] border-[#2c3e2d]'
                : 'bg-transparent text-[#556057] border-[#e5e2da] hover:border-[#2c3e2d] hover:text-[#243026]'
            }`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>제3열람실: 테라리움</span>
          </button>
        </div>

        {/* Search */}
        <div className="w-full md:w-72 relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="도감 항목 또는 학명 검색..."
            className="w-full pl-8 pr-4 py-1.5 text-xs bg-[#ffffff] border border-[#e5e2da] text-[#243026] placeholder-[#909891] focus:outline-none focus:border-[#2c3e2d]"
          />
          <Search className="w-3.5 h-3.5 text-[#788279] absolute left-2.5 top-2" />
        </div>
      </div>

      {/* Shelves Layout Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArchive.map(item => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="group bg-[#ffffff] border border-[#e5e2da] hover:border-[#2c3e2d] p-4 flex flex-col justify-between cursor-pointer transition-all duration-200 shadow-xs hover:shadow-md"
          >
            {/* Shelf Banner & Call Number */}
            <div className="bg-[#faf9f6] px-3 py-1.5 border border-[#e5e2da] flex items-center justify-between mb-3">
              <span className="font-mono text-xs text-[#243026] font-bold">
                {item.callNumber}
              </span>
              <span className="text-[11px] text-[#556057] uppercase tracking-wider">
                {item.categoryName}
              </span>
            </div>

            {/* Photo */}
            <div className="relative aspect-[16/10] bg-[#f0eee6] border border-[#e5e2da] overflow-hidden mb-3">
              <img
                src={item.imageUrl}
                alt={item.nameKr}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#ffffff] border border-[#e5e2da] text-[#243026] text-[10px]">
                난이도: {item.difficulty}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 flex flex-col justify-between space-y-3">
              <div>
                <h3 className="text-lg font-bold text-[#243026] group-hover:underline">
                  {item.nameKr}
                </h3>
                <p className="text-xs italic text-[#788279] mb-2">
                  {item.nameSci}
                </p>
                <p className="text-xs text-[#556057] leading-relaxed line-clamp-2">
                  {item.summary}
                </p>
              </div>

              {/* Quick specs pill row */}
              <div className="bg-[#faf9f6] p-2.5 border border-[#e5e2da] space-y-1 text-xs text-[#243026]">
                <div className="flex items-center gap-1.5">
                  <Sun className="w-3.5 h-3.5 text-[#2c3e2d] shrink-0" />
                  <span className="truncate">{item.lightRequirement}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Droplets className="w-3.5 h-3.5 text-[#2c3e2d] shrink-0" />
                  <span className="truncate">{item.wateringGuide}</span>
                </div>
              </div>

              {/* Footer action */}
              <div className="pt-2 border-t border-[#f0eee6] flex items-center justify-between text-xs text-[#243026] font-bold">
                <span>상세 열람 및 처방전</span>
                <ChevronRight className="w-4 h-4 text-[#2c3e2d] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Botanical Book Drawer Modal */}
      {activeItem && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto bg-[#243026]/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6"
          onClick={() => setActiveItem(null)}
        >
          <div 
            className="bg-[#ffffff] w-full max-w-4xl border border-[#e5e2da] shadow-2xl overflow-hidden flex flex-col max-h-[92vh] animate-in fade-in duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#2c3e2d] text-[#ffffff] px-6 py-4 flex items-center justify-between border-b border-[#2c3e2d]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-[#ffffff] px-2 py-0.5 bg-[#3d553e] border border-[#ffffff]/30">
                  {activeItem.callNumber}
                </span>
                <div>
                  <h3 className="text-lg font-bold">{activeItem.nameKr}</h3>
                  <p className="text-xs text-[#ffffff]/80 italic">{activeItem.nameSci}</p>
                </div>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="p-1.5 border border-transparent hover:border-[#ffffff]/40 text-[#ffffff] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-6 space-y-6 flex-1 text-sm text-[#243026]">
              {/* Top Section: Photo + Summary + Specs */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-5 aspect-[4/3] overflow-hidden border border-[#e5e2da] bg-[#f0eee6]">
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.nameKr}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="md:col-span-7 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#788279] block mb-1">
                      {activeItem.shelfRoom}
                    </span>
                    <p className="text-sm text-[#556057] leading-relaxed">
                      {activeItem.summary}
                    </p>
                  </div>

                  {/* Lore / Quote */}
                  {activeItem.quotesOrLore && (
                    <div className="p-3 bg-[#faf9f6] border border-[#e5e2da] text-xs text-[#556057] italic">
                      {activeItem.quotesOrLore}
                    </div>
                  )}

                  {/* Specs Matrix */}
                  <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-[#f0eee6]">
                    <div className="bg-[#faf9f6] p-2.5 border border-[#e5e2da] flex items-center gap-2">
                      <Sun className="w-4 h-4 text-[#2c3e2d] shrink-0" />
                      <div>
                        <span className="text-[10px] text-[#788279] block">일조 환경</span>
                        <span className="font-medium text-[11px]">{activeItem.lightRequirement}</span>
                      </div>
                    </div>
                    <div className="bg-[#faf9f6] p-2.5 border border-[#e5e2da] flex items-center gap-2">
                      <Droplets className="w-4 h-4 text-[#2c3e2d] shrink-0" />
                      <div>
                        <span className="text-[10px] text-[#788279] block">물주기 기준</span>
                        <span className="font-medium text-[11px]">{activeItem.wateringGuide}</span>
                      </div>
                    </div>
                    <div className="bg-[#faf9f6] p-2.5 border border-[#e5e2da] flex items-center gap-2">
                      <Thermometer className="w-4 h-4 text-[#2c3e2d] shrink-0" />
                      <div>
                        <span className="text-[10px] text-[#788279] block">온도 / 습도</span>
                        <span className="font-medium text-[11px]">{activeItem.temperature} ({activeItem.humidity})</span>
                      </div>
                    </div>
                    <div className="bg-[#faf9f6] p-2.5 border border-[#e5e2da] flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#2c3e2d] shrink-0" />
                      <div>
                        <span className="text-[10px] text-[#788279] block">반려동물 안전성</span>
                        <span className="font-medium text-[11px]">{activeItem.toxicity}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Core Care Tips */}
              <div className="bg-[#ffffff] p-5 border border-[#e5e2da] space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-[#243026]">
                  <Leaf className="w-4 h-4 text-[#2c3e2d]" />
                  <span>사서의 핵심 관리 지침 (Essential Care Guide)</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {activeItem.careTips.map((tip, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs bg-[#faf9f6] p-3 border border-[#e5e2da]">
                      <span className="w-4 h-4 bg-[#2c3e2d] text-[#ffffff] flex items-center justify-center text-[10px] font-mono shrink-0 mt-0.5 rounded-xs">
                        {idx + 1}
                      </span>
                      <p className="leading-relaxed text-[#556057]">{tip}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4-Season Calendar Guide */}
              <div className="bg-[#ffffff] p-5 border border-[#e5e2da] space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-[#243026]">
                  <Calendar className="w-4 h-4 text-[#2c3e2d]" />
                  <span>사계절 돌봄 캘린더 (Seasonal Calendar)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div className="bg-[#faf9f6] p-3 border border-[#e5e2da] space-y-1">
                    <span className="font-bold block text-[#243026]">🌸 봄 (3~5월)</span>
                    <p className="text-[#556057] leading-relaxed text-[11px]">{activeItem.seasonalGuide.spring}</p>
                  </div>
                  <div className="bg-[#faf9f6] p-3 border border-[#e5e2da] space-y-1">
                    <span className="font-bold block text-[#243026]">☀️ 여름 (6~8월)</span>
                    <p className="text-[#556057] leading-relaxed text-[11px]">{activeItem.seasonalGuide.summer}</p>
                  </div>
                  <div className="bg-[#faf9f6] p-3 border border-[#e5e2da] space-y-1">
                    <span className="font-bold block text-[#243026]">🍂 가을 (9~11월)</span>
                    <p className="text-[#556057] leading-relaxed text-[11px]">{activeItem.seasonalGuide.autumn}</p>
                  </div>
                  <div className="bg-[#faf9f6] p-3 border border-[#e5e2da] space-y-1">
                    <span className="font-bold block text-[#243026]">❄️ 겨울 (12~2월)</span>
                    <p className="text-[#556057] leading-relaxed text-[11px]">{activeItem.seasonalGuide.winter}</p>
                  </div>
                </div>
              </div>

              {/* Troubleshoot Index */}
              <div className="bg-[#ffffff] p-5 border border-[#e5e2da] space-y-3">
                <h4 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-[#243026]">
                  <HelpCircle className="w-4 h-4 text-[#2c3e2d]" />
                  <span>이상 증상 처방전 (Troubleshoot & Remedies)</span>
                </h4>
                <div className="space-y-2.5">
                  {activeItem.troubleshoot.map((tb, idx) => (
                    <div key={idx} className="bg-[#faf9f6] p-3.5 border border-[#e5e2da] text-xs space-y-1">
                      <div className="font-bold flex items-center gap-1.5 text-[#243026]">
                        <span>증상:</span> {tb.symptom}
                      </div>
                      <div className="text-[#556057]">
                        <span className="font-medium">원인:</span> {tb.cause}
                      </div>
                      <div className="pt-1 border-t border-[#e5e2da] font-bold text-[#2c3e2d]">
                        <span>해결 처방:</span> {tb.solution}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
