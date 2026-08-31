import React, { useState } from 'react';
import { 
  Droplets, 
  Plus, 
  Bookmark, 
  MapPin, 
  Leaf,
  Trash2,
  BookOpen
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GardenJournalItem, Post } from '../types';

interface MyGardenCardProps {
  gardenItems: GardenJournalItem[];
  bookmarkedPosts: Post[];
  onWaterPlant: (plantId: string) => void;
  onAddGardenItem: (item: GardenJournalItem) => void;
  onRemoveGardenItem: (plantId: string) => void;
  onSelectPost: (post: Post) => void;
}

export const MyGardenCard: React.FC<MyGardenCardProps> = ({
  gardenItems,
  bookmarkedPosts,
  onWaterPlant,
  onAddGardenItem,
  onRemoveGardenItem,
  onSelectPost,
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'plant' | 'flower' | 'terrarium'>('plant');
  const [location, setLocation] = useState('서재 책상 위');
  const [interval, setInterval] = useState(7);
  const [notes, setNotes] = useState('');

  const calculateWateringStatus = (lastWateredStr: string, intervalDays: number) => {
    const lastDate = new Date(lastWateredStr.replace(/\./g, '-'));
    const today = new Date();
    const diffTime = today.getTime() - lastDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    const remaining = intervalDays - diffDays;

    if (remaining <= 0) {
      return { status: 'urgent', text: '오늘 관수 필요', color: 'border-[#2c3e2d] bg-[#2c3e2d] text-[#ffffff]' };
    } else if (remaining <= 2) {
      return { status: 'warning', text: `${remaining}일 후 관수 예정`, color: 'border-[#e5e2da] bg-[#faf9f6] text-[#243026]' };
    } else {
      return { status: 'good', text: `${remaining}일 남음 (수분 적정)`, color: 'border-[#e5e2da] bg-[#ffffff] text-[#556057]' };
    }
  };

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const todayStr = new Date().toISOString().split('T')[0].replace(/-/g, '.');
    const defaultImg = category === 'terrarium' 
      ? 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80'
      : category === 'flower'
      ? 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80'
      : 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80';

    const newItem: GardenJournalItem = {
      id: `garden-${Date.now()}`,
      plantName: name.trim(),
      category,
      imageUrl: defaultImg,
      adoptedDate: todayStr,
      lastWatered: todayStr,
      waterIntervalDays: Number(interval) || 7,
      location,
      notes: notes.trim() || '서재에 함께하는 반려 식물'
    };

    onAddGardenItem(newItem);
    setName('');
    setNotes('');
    setShowAddForm(false);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  return (
    <div className="space-y-8 font-serif">
      {/* Clean Header */}
      <div className="bg-[#ffffff] text-[#243026] border border-[#e5e2da] p-6 md:p-8 shadow-xs relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-[#faf9f6] text-[#556057] border border-[#e5e2da] text-xs font-mono rounded-xs">
              BORROWER & GARDEN STUDY ID: GL-8842
            </span>
            <span className="text-xs uppercase tracking-widest text-[#788279]">Archive Reader Card</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-light tracking-tight text-[#243026]">
            Borrower Ledger (나의 정원 서재 & 식물 돌봄 대출증)
          </h2>

          <p className="text-xs sm:text-sm text-[#68736a] leading-relaxed">
            서재에서 함께 살아 숨 쉬는 식물들의 물주기 주기를 기록하고, 도서관 서가에서 스크랩한 유용한 관리 노트를 모아보는 개인 서재입니다.
          </p>

          <div className="pt-3 border-t border-[#f0eee6] flex flex-wrap gap-4 text-xs text-[#556057]">
            <div>
              <span>등록된 나의 반려 식물: </span>
              <strong className="text-[#243026] text-sm ml-1 font-mono">{gardenItems.length}그루</strong>
            </div>
            <span>·</span>
            <div>
              <span>서재 보관함(스크랩): </span>
              <strong className="text-[#243026] text-sm ml-1 font-mono">{bookmarkedPosts.length}권</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Section 1: My Plants Manager */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#e5e2da] pb-3">
          <div>
            <h3 className="text-lg font-bold text-[#243026] flex items-center gap-2">
              <Leaf className="w-5 h-5 text-[#2c3e2d]" />
              <span>서재 식물 돌봄 관리대장 (Care Ledger)</span>
            </h3>
            <p className="text-xs text-[#788279] mt-0.5">
              버튼을 눌러 오늘 물주기를 완료하면 다음 급수 주기가 자동으로 계산됩니다.
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#2c3e2d] hover:bg-[#3d553e] text-[#ffffff] text-xs border border-[#2c3e2d] transition-all shadow-xs rounded-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showAddForm ? '입력창 닫기' : '내 식물 추가 등록'}</span>
          </button>
        </div>

        {/* Add Plant Form */}
        {showAddForm && (
          <form onSubmit={handleCreateItem} className="bg-[#ffffff] p-5 border border-[#e5e2da] space-y-4 text-xs shadow-xs">
            <h4 className="font-bold text-[#243026] text-sm uppercase tracking-wider">
              새 반려 식물 / 테라리움 등록
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[#243026] mb-1 font-bold">식물 / 작품명 *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="예: 보스턴 고사리, 책상 위 이끼병"
                  className="w-full p-2 bg-[#ffffff] border border-[#e5e2da] text-xs text-[#243026] focus:outline-none focus:border-[#2c3e2d]"
                  required
                />
              </div>

              <div>
                <label className="block text-[#243026] mb-1 font-bold">분류</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full p-2 bg-[#ffffff] border border-[#e5e2da] text-xs text-[#243026] focus:outline-none focus:border-[#2c3e2d]"
                >
                  <option value="plant">관엽식물</option>
                  <option value="flower">꽃·절화</option>
                  <option value="terrarium">테라리움</option>
                </select>
              </div>

              <div>
                <label className="block text-[#243026] mb-1 font-bold">물주기 주기 (일 단위)</label>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={interval}
                  onChange={(e) => setInterval(Number(e.target.value))}
                  className="w-full p-2 bg-[#ffffff] border border-[#e5e2da] text-xs text-[#243026] focus:outline-none focus:border-[#2c3e2d]"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[#243026] mb-1 font-bold">배치 공간</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="예: 서재 원목 책상 위, 북선반"
                  className="w-full p-2 bg-[#ffffff] border border-[#e5e2da] text-xs text-[#243026] focus:outline-none focus:border-[#2c3e2d]"
                />
              </div>
              <div>
                <label className="block text-[#243026] mb-1 font-bold">메모 & 관리 팁</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="예: 직사광선 피하고 주 2회 공중분무"
                  className="w-full p-2 bg-[#ffffff] border border-[#e5e2da] text-xs text-[#243026] focus:outline-none focus:border-[#2c3e2d]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[#f0eee6]">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-3 py-1.5 border border-[#e5e2da] text-[#556057] hover:border-[#2c3e2d] hover:text-[#243026]"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-[#2c3e2d] text-[#ffffff] border border-[#2c3e2d] font-bold hover:bg-[#3d553e]"
              >
                관리대장에 추가
              </button>
            </div>
          </form>
        )}

        {/* Plant Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {gardenItems.map(item => {
            const status = calculateWateringStatus(item.lastWatered, item.waterIntervalDays);
            return (
              <div
                key={item.id}
                className="bg-[#ffffff] border border-[#e5e2da] hover:border-[#2c3e2d] p-4 flex gap-4 items-center justify-between shadow-xs transition-all"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.imageUrl}
                    alt={item.plantName}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover border border-[#e5e2da] shrink-0"
                  />
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-[#243026] truncate">
                        {item.plantName}
                      </h4>
                    </div>
                    <p className="text-[11px] text-[#788279] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#2c3e2d]" />
                      <span>{item.location}</span>
                    </p>
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-[#788279] font-mono">마지막: {item.lastWatered}</span>
                      <span className={`px-2 py-0.2 border font-mono ${status.color}`}>
                        {status.text}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <button
                    onClick={() => {
                      onWaterPlant(item.id);
                      confetti({
                        particleCount: 25,
                        spread: 50,
                        origin: { y: 0.8 },
                        colors: ['#2c3e2d', '#97D4A2']
                      });
                    }}
                    className="px-3 py-1.5 bg-[#2c3e2d] hover:bg-[#3d553e] text-[#ffffff] border border-[#2c3e2d] text-xs flex items-center gap-1 transition-all active:scale-95 shadow-xs rounded-sm"
                    title="오늘 물주기 완료 기록"
                  >
                    <Droplets className="w-3.5 h-3.5" />
                    <span>물주기 완료</span>
                  </button>

                  <button
                    onClick={() => onRemoveGardenItem(item.id)}
                    className="text-[#788279] hover:text-[#243026] p-1 transition-colors"
                    title="목록에서 삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 2: Bookmarked Community Articles */}
      <div className="space-y-4 pt-4 border-t border-[#e5e2da]">
        <h3 className="text-lg font-bold text-[#243026] flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-[#2c3e2d]" />
          <span>서재 스크랩 보관함 (Saved Articles & Photos)</span>
        </h3>

        {bookmarkedPosts.length === 0 ? (
          <div className="bg-[#ffffff] p-8 text-center border border-[#e5e2da] space-y-2 text-xs text-[#788279] shadow-xs">
            <BookOpen className="w-8 h-8 mx-auto mb-1 text-[#788279]" />
            <p>메인 사진 열람실에서 마음에 드는 식물 기록의 북마크 아이콘을 누르면 이곳에 보관됩니다.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarkedPosts.map(post => (
              <div
                key={post.id}
                onClick={() => onSelectPost(post)}
                className="bg-[#ffffff] border border-[#e5e2da] hover:border-[#2c3e2d] p-3 flex gap-3 items-center cursor-pointer transition-all shadow-xs"
              >
                <img
                  src={post.imageUrl}
                  alt={post.plantName}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 object-cover border border-[#e5e2da] shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <span className="text-[10px] font-mono text-[#788279] block">
                    {post.catalogNo}
                  </span>
                  <h4 className="text-xs font-bold text-[#243026] truncate">
                    {post.title}
                  </h4>
                  <span className="text-[11px] text-[#556057] block">
                    {post.plantName}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
