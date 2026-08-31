export type CategoryType = 'all' | 'plant' | 'flower' | 'terrarium';

export interface CommentItem {
  id: string;
  author: string;
  authorAvatar: string;
  authorRole?: string;
  content: string;
  createdAt: string;
  likes?: number;
}

export interface Post {
  id: string;
  title: string;
  plantName: string;
  scientificName?: string;
  category: 'plant' | 'flower' | 'terrarium';
  categoryLabel: string;
  catalogNo: string; // Library shelf catalog number e.g. LIB-01-MON
  author: {
    name: string;
    avatar: string;
    badge: string;
    location?: string;
  };
  imageUrl: string;
  content: string;
  careTags: string[];
  growthPeriod?: string;
  sunlightLevel: '직사광선' | '양지' | '반양지' | '반음지' | '음지';
  waterCycle: string;
  difficulty: '쉬움' | '보통' | '어려움';
  likesCount: number;
  likedByMe: boolean;
  bookmarksCount: number;
  bookmarkedByMe: boolean;
  comments: CommentItem[];
  createdAt: string;
  careTipSnippet?: string;
  spaceType: '거실 창가' | '서재 책상' | '베란다 정원' | '침실' | '식탁 위' | '오피스 테스크';
}

export interface BotanicalArchiveItem {
  id: string;
  callNumber: string; // 서가 청구기호 e.g. SEC.01-PL08
  nameKr: string;
  nameSci: string;
  category: 'plant' | 'flower' | 'terrarium';
  categoryName: string;
  difficulty: '초급' | '중급' | '고급';
  shelfRoom: string; // 제1서가, 제2서가, 제3서가
  summary: string;
  imageUrl: string;
  lightRequirement: string;
  wateringGuide: string;
  temperature: string;
  humidity: string;
  airPurification: '매우 높음' | '높음' | '보통' | '해당 없음';
  toxicity: '반려동물 안전' | '반려동물 주의' | '독성 없음';
  careTips: string[];
  seasonalGuide: {
    spring: string;
    summer: string;
    autumn: string;
    winter: string;
  };
  troubleshoot: {
    symptom: string;
    cause: string;
    solution: string;
  }[];
  quotesOrLore?: string;
}

export interface ClinicDiagnosis {
  id: string;
  targetCategory: 'plant' | 'flower' | 'terrarium' | 'all';
  symptom: string;
  tag: string;
  urgency: '주의' | '경고' | '위급';
  cause: string;
  prescription: string;
  steps: string[];
  prevention: string;
}

export interface GardenJournalItem {
  id: string;
  plantName: string;
  category: 'plant' | 'flower' | 'terrarium';
  imageUrl: string;
  adoptedDate: string;
  lastWatered: string;
  waterIntervalDays: number;
  location: string;
  notes: string;
}
