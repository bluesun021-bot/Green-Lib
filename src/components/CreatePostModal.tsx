import React, { useState, useRef } from 'react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  Sparkles, 
  Leaf, 
  Droplets, 
  Sun, 
  Tag, 
  Lightbulb, 
  CheckCircle2 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Post } from '../types';

interface CreatePostModalProps {
  onClose: () => void;
  onSubmitPost: (newPost: Post) => void;
}

const PRESET_PHOTOS = [
  {
    label: '이끼 테라리움',
    category: 'terrarium' as const,
    url: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80',
    plantName: '유리 플라스크 비단이끼',
  },
  {
    label: '몬스테라 델리시오사',
    category: 'plant' as const,
    url: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80',
    plantName: '몬스테라 델리시오사',
  },
  {
    label: '핑크 작약 절화',
    category: 'flower' as const,
    url: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1000&q=80',
    plantName: '코랄 챠밍 작약',
  },
  {
    label: '유리 돔 피토니아',
    category: 'terrarium' as const,
    url: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80',
    plantName: '레드스타 피토니아 돔',
  },
  {
    label: '올리브 나무 토분',
    category: 'plant' as const,
    url: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=1000&q=80',
    plantName: '유러피안 올리브 나무',
  },
  {
    label: '잉글리시 로즈',
    category: 'flower' as const,
    url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=80',
    plantName: '살구빛 잉글리시 로즈',
  }
];

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  onClose,
  onSubmitPost,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [category, setCategory] = useState<'plant' | 'flower' | 'terrarium'>('plant');
  const [title, setTitle] = useState('');
  const [plantName, setPlantName] = useState('');
  const [scientificName, setScientificName] = useState('');
  const [imageUrl, setImageUrl] = useState(PRESET_PHOTOS[1].url);
  const [content, setContent] = useState('');
  const [sunlightLevel, setSunlightLevel] = useState<'직사광선' | '양지' | '반양지' | '반음지' | '음지'>('반양지');
  const [waterCycle, setWaterCycle] = useState('겉흙 2~3cm 마를 때');
  const [difficulty, setDifficulty] = useState<'쉬움' | '보통' | '어려움'>('보통');
  const [spaceType, setSpaceType] = useState<'서재 책상' | '거실 창가' | '베란다 정원' | '침실' | '식탁 위' | '오피스 테스크'>('서재 책상');
  const [growthPeriod, setGrowthPeriod] = useState('6개월 동행 중');
  const [careTipSnippet, setCareTipSnippet] = useState('');
  const [tagsInput, setTagsInput] = useState('서재식물, 반려식물, 초록기록');
  const [isDragging, setIsDragging] = useState(false);

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setImageUrl(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !plantName.trim() || !content.trim()) {
      alert('도서 제목, 식물명, 그리고 본문 내용을 입력해주세요.');
      return;
    }

    // Category label
    let categoryLabel = '관엽식물 서가';
    let catCode = 'PL';
    if (category === 'flower') {
      categoryLabel = '절화·초화 서가';
      catCode = 'FL';
    } else if (category === 'terrarium') {
      categoryLabel = '테라리움 서가';
      catCode = 'TR';
    }

    const randomCatalogNum = Math.floor(1000 + Math.random() * 9000);
    const catalogNo = `LIB-${catCode}-${randomCatalogNum}`;

    const parsedTags = tagsInput
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(t => t.length > 0);

    const newPost: Post = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      plantName: plantName.trim(),
      scientificName: scientificName.trim() || undefined,
      category,
      categoryLabel,
      catalogNo,
      author: {
        name: '정원 사서',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
        badge: '서재 기록자',
        location: spaceType,
      },
      imageUrl,
      content: content.trim(),
      careTags: parsedTags.length > 0 ? parsedTags : ['서재기록', '그린라이브러리'],
      growthPeriod,
      sunlightLevel,
      waterCycle,
      difficulty,
      likesCount: 1,
      likedByMe: true,
      bookmarksCount: 0,
      bookmarkedByMe: false,
      spaceType,
      careTipSnippet: careTipSnippet.trim() || undefined,
      createdAt: '방금 전',
      comments: [],
    };

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#2c3e2d', '#97D4A2', '#d8cfbc']
    });

    onSubmitPost(newPost);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#2c3e2d]/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 md:p-6 font-serif">
      <div 
        className="bg-[#f8f5f2] w-full max-w-3xl border border-[#2c3e2d] shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#2c3e2d] text-[#f8f5f2] px-6 py-4 flex items-center justify-between border-b border-[#2c3e2d]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#3d553e] border border-[#f8f5f2]/40 flex items-center justify-center text-[#f8f5f2]">
              <Leaf className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-lg font-light tracking-tight text-[#f8f5f2]">
                New Catalog Entry (식물 사진 & 서재 기록 등록)
              </h3>
              <p className="text-xs text-[#f8f5f2]/75">
                그린 라이브러리 서가에 당신의 식물 사진과 돌봄 이야기를 보관합니다.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#f8f5f2]/80 hover:text-[#f8f5f2] hover:bg-[#3d553e] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-6 flex-1 text-sm text-[#2c3e2d]">
          
          {/* Category selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider mb-2">
              서가 분류 선택 *
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setCategory('plant')}
                className={`py-2.5 px-3 border text-xs font-serif flex items-center justify-center gap-2 transition-all ${
                  category === 'plant'
                    ? 'bg-[#2c3e2d] text-[#f8f5f2] border-[#2c3e2d]'
                    : 'bg-[#e8e4de] text-[#2c3e2d] border-[#2c3e2d] hover:bg-[#f1ede8]'
                }`}
              >
                <Leaf className="w-4 h-4" />
                <span>관엽·반려식물</span>
              </button>

              <button
                type="button"
                onClick={() => setCategory('flower')}
                className={`py-2.5 px-3 border text-xs font-serif flex items-center justify-center gap-2 transition-all ${
                  category === 'flower'
                    ? 'bg-[#2c3e2d] text-[#f8f5f2] border-[#2c3e2d]'
                    : 'bg-[#e8e4de] text-[#2c3e2d] border-[#2c3e2d] hover:bg-[#f1ede8]'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>꽃·절화</span>
              </button>

              <button
                type="button"
                onClick={() => setCategory('terrarium')}
                className={`py-2.5 px-3 border text-xs font-serif flex items-center justify-center gap-2 transition-all ${
                  category === 'terrarium'
                    ? 'bg-[#2c3e2d] text-[#f8f5f2] border-[#2c3e2d]'
                    : 'bg-[#e8e4de] text-[#2c3e2d] border-[#2c3e2d] hover:bg-[#f1ede8]'
                }`}
              >
                <Droplets className="w-4 h-4" />
                <span>테라리움·생태계</span>
              </button>
            </div>
          </div>

          {/* Photo Upload & Presets */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider">
              사진 등록 (드래그 & 드롭 또는 추천 프리셋 선택) *
            </label>

            {/* Upload Box */}
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border border-dashed p-4 flex flex-col md:flex-row items-center gap-4 cursor-pointer transition-all ${
                isDragging
                  ? 'border-[#2c3e2d] bg-[#e8e4de]'
                  : 'border-[#2c3e2d] bg-[#f1ede8] hover:bg-[#e8e4de]'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    handleFileUpload(e.target.files[0]);
                  }
                }}
              />

              <div className="w-24 h-20 bg-white overflow-hidden shrink-0 border border-[#2c3e2d] flex items-center justify-center relative">
                {imageUrl ? (
                  <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-8 h-8 opacity-40 text-[#2c3e2d]" />
                )}
              </div>

              <div className="text-center md:text-left text-xs space-y-1">
                <p className="font-bold text-[#2c3e2d] flex items-center justify-center md:justify-start gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>내 기기에서 사진 파일 업로드</span>
                </p>
                <p className="text-[11px] opacity-70">
                  JPG, PNG 이미지를 드래그하거나 클릭하여 선택하세요.
                </p>
              </div>
            </div>

            {/* Presets */}
            <div>
              <span className="text-[11px] opacity-70 block mb-1.5 uppercase tracking-wider">
                또는 라이브러리 추천 테마 사진 선택:
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {PRESET_PHOTOS.map((preset, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setImageUrl(preset.url);
                      setPlantName(preset.plantName);
                      setCategory(preset.category);
                    }}
                    className={`cursor-pointer border overflow-hidden p-1 bg-[#f8f5f2] transition-all text-center ${
                      imageUrl === preset.url ? 'border-[#2c3e2d] bg-[#e8e4de] ring-1 ring-[#2c3e2d]' : 'border-[#2c3e2d]/50 hover:border-[#2c3e2d]'
                    }`}
                  >
                    <img src={preset.url} alt={preset.label} className="w-full h-12 object-cover border border-[#2c3e2d]/30" />
                    <span className="text-[10px] block mt-1 truncate">
                      {preset.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Plant Name & Title */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1 uppercase tracking-wider">
                식물 / 테라리움 / 꽃 이름 *
              </label>
              <input
                type="text"
                value={plantName}
                onChange={(e) => setPlantName(e.target.value)}
                placeholder="예: 몬스테라 델리시오사, 비단이끼 테라리움"
                className="w-full px-3.5 py-2 text-xs bg-[#e8e4de] border border-[#2c3e2d] text-[#2c3e2d] focus:outline-none focus:bg-[#f8f5f2]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1 uppercase tracking-wider">
                학명 또는 영문명 (선택)
              </label>
              <input
                type="text"
                value={scientificName}
                onChange={(e) => setScientificName(e.target.value)}
                placeholder="예: Monstera deliciosa, Moss Vivarium"
                className="w-full px-3.5 py-2 text-xs bg-[#e8e4de] border border-[#2c3e2d] text-[#2c3e2d] focus:outline-none focus:bg-[#f8f5f2] italic"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1 uppercase tracking-wider">
              기록 제목 *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="예: 서재 원목 책상 위 1년간 자리잡은 밀폐형 테라리움"
              className="w-full px-3.5 py-2 text-xs bg-[#e8e4de] border border-[#2c3e2d] text-[#2c3e2d] focus:outline-none focus:bg-[#f8f5f2]"
              required
            />
          </div>

          {/* Care Specs 4-Columns */}
          <div className="bg-[#e8e4de] p-4 border border-[#2c3e2d] space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Sun className="w-3.5 h-3.5" />
              <span>도서관 돌봄 규격 (Care Specifications)</span>
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block text-[11px] opacity-70 mb-1">일조 환경</label>
                <select
                  value={sunlightLevel}
                  onChange={(e) => setSunlightLevel(e.target.value as any)}
                  className="w-full p-2 bg-[#f8f5f2] border border-[#2c3e2d] text-xs text-[#2c3e2d] focus:outline-none"
                >
                  <option value="직사광선">직사광선</option>
                  <option value="양지">양지 (밝은 창가)</option>
                  <option value="반양지">반양지 (산란광)</option>
                  <option value="반음지">반음지 (은은한 실내)</option>
                  <option value="음지">음지</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] opacity-70 mb-1">물주기 주기</label>
                <input
                  type="text"
                  value={waterCycle}
                  onChange={(e) => setWaterCycle(e.target.value)}
                  placeholder="예: 겉흙 마를 때, 1주 1회"
                  className="w-full p-2 bg-[#f8f5f2] border border-[#2c3e2d] text-xs text-[#2c3e2d] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] opacity-70 mb-1">돌봄 난이도</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as any)}
                  className="w-full p-2 bg-[#f8f5f2] border border-[#2c3e2d] text-xs text-[#2c3e2d] focus:outline-none"
                >
                  <option value="쉬움">쉬움</option>
                  <option value="보통">보통</option>
                  <option value="어려움">어려움</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] opacity-70 mb-1">식재 공간</label>
                <select
                  value={spaceType}
                  onChange={(e) => setSpaceType(e.target.value as any)}
                  className="w-full p-2 bg-[#f8f5f2] border border-[#2c3e2d] text-xs text-[#2c3e2d] focus:outline-none"
                >
                  <option value="서재 책상">서재 책상</option>
                  <option value="거실 창가">거실 창가</option>
                  <option value="베란다 정원">베란다 정원</option>
                  <option value="식탁 위">식탁 위</option>
                  <option value="침실">침실</option>
                  <option value="오피스 테스크">오피스 테스크</option>
                </select>
              </div>
            </div>
          </div>

          {/* Story & Content */}
          <div>
            <label className="block text-xs font-bold mb-1 uppercase tracking-wider">
              식물 돌봄 이야기 & 동행 기록 *
            </label>
            <textarea
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="이 식물/꽃/테라리움을 어떻게 가꾸고 계신가요? 배치한 공간의 분위기, 물주는 방식, 겪었던 시행착오 등을 서재의 다른 이웃들과 나눠주세요."
              className="w-full p-3 text-xs bg-[#e8e4de] border border-[#2c3e2d] focus:outline-none focus:bg-[#f8f5f2] text-[#2c3e2d] leading-relaxed"
              required
            />
          </div>

          {/* Librarian Tip & Tags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1 uppercase tracking-wider flex items-center gap-1">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>나만의 꿀팁 메모 (사서의 한마디)</span>
              </label>
              <input
                type="text"
                value={careTipSnippet}
                onChange={(e) => setCareTipSnippet(e.target.value)}
                placeholder="예: 뚜껑을 주 1회 열어 환기해주면 곰팡이가 생기지 않습니다."
                className="w-full px-3.5 py-2 text-xs bg-[#e8e4de] border border-[#2c3e2d] focus:outline-none focus:bg-[#f8f5f2] text-[#2c3e2d]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1 uppercase tracking-wider flex items-center gap-1">
                <Tag className="w-3.5 h-3.5" />
                <span>키워드 태그 (쉼표로 구분)</span>
              </label>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="예: 반음지추천, 이끼케어, 토분식재"
                className="w-full px-3.5 py-2 text-xs bg-[#e8e4de] border border-[#2c3e2d] focus:outline-none focus:bg-[#f8f5f2] text-[#2c3e2d]"
              />
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-[#2c3e2d]/30 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-[#2c3e2d] text-xs font-serif text-[#2c3e2d] hover:bg-[#e8e4de] transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-[#2c3e2d] hover:bg-[#3d553e] text-[#f8f5f2] border border-[#2c3e2d] text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>도서관 서가에 기록 등록</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
