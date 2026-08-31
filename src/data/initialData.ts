import { BotanicalArchiveItem, ClinicDiagnosis, GardenJournalItem, Post } from '../types';

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    title: '서재 원목 책상 위 1년간 자리잡은 밀폐형 이끼 테라리움',
    plantName: '비단이끼 & 후마타 고사리 테라리움',
    scientificName: 'Leucobryum glaucum & Davallia mariesii',
    category: 'terrarium',
    categoryLabel: '테라리움 서가',
    catalogNo: 'LIB-TR-0102',
    author: {
      name: '도서관지기 준혁',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      badge: '수석 사서',
      location: '서재 책상'
    },
    imageUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1200&q=85',
    content: '1년 전 고요한 주말에 제작한 밀폐형 테라리움입니다. 원형 보틀 속에 비단이끼와 제주 화산석, 후마타 고사리를 식재했습니다. 3개월에 한 번씩만 살짝 뚜껑을 열어 환기하고 증류수를 가볍게 스프레이해주면 스스로 수증기가 맺히고 순환하며 푸르름을 유지합니다. 서재의 앤틱 램프 빛만으로도 건강하게 자라고 있어요.',
    careTags: ['밀폐형 순환계', '반음지 추천', '분무 주기 3개월', '이끼 케어'],
    growthPeriod: '1년 2개월 동행 중',
    sunlightLevel: '반음지',
    waterCycle: '3개월 1회 극소량',
    difficulty: '쉬움',
    likesCount: 142,
    likedByMe: false,
    bookmarksCount: 68,
    bookmarkedByMe: false,
    spaceType: '서재 책상',
    careTipSnippet: '유리벽면에 물방울이 너무 많이 맺혀 흐를 때는 뚜껑을 20분간 열어 습도를 조절해 주면 곰팡이를 예방할 수 있습니다.',
    createdAt: '2시간 전',
    comments: [
      {
        id: 'c-1',
        author: '초록기록자',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
        authorRole: '테라리움 입문자',
        content: '책상 위 스탠드 조명 아래 두어도 잘 자라나요? 너무 싱그럽고 서재 분위기와 잘 어울리네요.',
        createdAt: '1시간 전',
        likes: 5
      },
      {
        id: 'c-2',
        author: '도서관지기 준혁',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
        authorRole: '수석 사서',
        content: '네! LED 스탠드 빛으로도 광량이 충분합니다. 직사광선만 피해주시면 병 내부 온도가 올라가지 않아 쾌적합니다.',
        createdAt: '40분 전',
        likes: 3
      }
    ]
  },
  {
    id: 'post-2',
    title: '올봄 찢잎 5장을 연속으로 내어준 몬스테라 델리시오사',
    plantName: '몬스테라 델리시오사',
    scientificName: 'Monstera deliciosa',
    category: 'plant',
    categoryLabel: '관엽식물 서가',
    catalogNo: 'LIB-PL-0408',
    author: {
      name: '정원산책',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      badge: '열성 식집사',
      location: '거실 창가'
    },
    imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1200&q=85',
    content: '작년 당근에서 잎 2장짜리 유묘로 데려왔던 몬스테라가 코코봉을 타고 올라가며 대품이 되었습니다. 서재 겸 거실의 아침 햇살을 듬뿍 받고 자라더니 잎 구멍(폼폼)이 정말 우아하게 뚫렸어요. 토분에 심어 통기성을 높이고 겉흙 3cm가 마를 때 듬뿍 물을 주고 있습니다.',
    careTags: ['몬스테라', '코코봉 수형잡기', '토분 식재', '공기정화'],
    growthPeriod: '1년 6개월',
    sunlightLevel: '반양지',
    waterCycle: '겉흙 3cm 마를 때',
    difficulty: '쉬움',
    likesCount: 238,
    likedByMe: true,
    bookmarksCount: 94,
    bookmarkedByMe: true,
    spaceType: '거실 창가',
    careTipSnippet: '공중뿌리가 나오면 자르지 마시고 흙 쪽으로 유도해주면 지지력과 영양분 흡수가 2배로 좋아집니다.',
    createdAt: '5시간 전',
    comments: [
      {
        id: 'c-3',
        author: '플로라연',
        authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80',
        authorRole: '화훼 디자이너',
        content: '수형이 정말 단정하네요! 코코봉은 어떤 재질을 쓰셨나요?',
        createdAt: '3시간 전',
        likes: 2
      }
    ]
  },
  {
    id: 'post-3',
    title: '주말 아침을 여는 화병 꽂이: 코랄 작약과 유칼립투스',
    plantName: '코랄 챠밍 작약 & 블랙잭 유칼립투스',
    scientificName: 'Paeonia lactiflora & Eucalyptus cinerea',
    category: 'flower',
    categoryLabel: '절화·초화 서가',
    catalogNo: 'LIB-FL-0819',
    author: {
      name: '아틀리에 민',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      badge: '플로럴 큐레이터',
      location: '식탁 위'
    },
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1200&q=85',
    content: '몽우리 상태로 양재 꽃시장에서 데려온 코랄 작약이 사흘 만에 활짝 만개했습니다. 락스 한 방울을 섞은 차가운 얼음물에 매일 사선으로 줄기 끝을 1cm씩 잘라주니 벌써 일주일째 꽃잎 하나 떨어지지 않고 맑은 향기를 풍깁니다. 은은한 클래식 음악을 틀어둔 서재와 가장 잘 어울리는 꽃이에요.',
    careTags: ['절화 수명 연장', '물올림 팁', '작약 개화', '향기 테라피'],
    growthPeriod: '절화 7일차',
    sunlightLevel: '반양지',
    waterCycle: '매일 찬물 교체',
    difficulty: '보통',
    likesCount: 189,
    likedByMe: false,
    bookmarksCount: 77,
    bookmarkedByMe: false,
    spaceType: '식탁 위',
    careTipSnippet: '작약의 겉 잎 끈적거리는 꿀샘을 미온수로 살짝 닦아주면 꽃봉오리가 훨씬 부드럽고 균일하게 개화합니다.',
    createdAt: '8시간 전',
    comments: [
      {
        id: 'c-4',
        author: '초록별',
        authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
        content: '꿀샘 닦아주는 팁 정말 꿀팁이네요! 늘 몽우리 상태로 시들어서 속상했는데 적용해봐야겠어요.',
        createdAt: '6시간 전',
        likes: 8
      }
    ]
  },
  {
    id: 'post-4',
    title: '유리 돔(Glass Cloche) 속 작은 숲, 피토니아와 깃털이끼',
    plantName: '레드스타 피토니아 & 수태 깃털이끼',
    scientificName: 'Fittonia albivenis & Hypnum plumaeforme',
    category: 'terrarium',
    categoryLabel: '테라리움 서가',
    catalogNo: 'LIB-TR-0315',
    author: {
      name: '모스마스터',
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
      badge: '테라리움 장인',
      location: '서재 책상'
    },
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=85',
    content: '앤틱 황동 받침의 유리 돔 속에 조성한 소형 비바리움입니다. 붉은 잎맥이 매력적인 레드스타와 초록 깃털이끼의 색상 대비가 서재의 가죽 장정과 잘 어울립니다. 바닥층에는 훈탄과 활성탄을 넣어 냄새와 수질을 정화하도록 설계했습니다.',
    careTags: ['유리 돔', '피토니아', '습도 80%', '정화 활성탄'],
    growthPeriod: '6개월 유지 중',
    sunlightLevel: '반음지',
    waterCycle: '월 1~2회 안개분무',
    difficulty: '보통',
    likesCount: 175,
    likedByMe: false,
    bookmarksCount: 82,
    bookmarkedByMe: false,
    spaceType: '서재 책상',
    careTipSnippet: '피토니아는 잎이 약간 처질 때 수분이 부족하다는 신호입니다. 이때 가볍게 분무 후 돔을 닫아두면 2시간 만에 다시 빳빳해집니다.',
    createdAt: '1일 전',
    comments: []
  },
  {
    id: 'post-5',
    title: '잎맥의 은빛 벨벳 감촉, 안스리움 클라리네비움의 새잎',
    plantName: '안스리움 클라리네비움',
    scientificName: 'Anthurium clarinervium',
    category: 'plant',
    categoryLabel: '관엽식물 서가',
    catalogNo: 'LIB-PL-0922',
    author: {
      name: '희귀식물 연구가',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80',
      badge: '희귀종 컬렉터',
      location: '베란다 정원'
    },
    imageUrl: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=85',
    content: '하트 모양의 두터운 잎에 짙은 녹색과 선명한 은빛 잎맥이 도드라지는 클라리네비움입니다. 서재 창가에 두고 가습기로 습도 60% 이상을 유지해줬더니 붉은 빛을 띤 새 잎이 손바닥만하게 펼쳐졌네요. 물빠짐이 아주 좋은 바크와 펄라이트 배합토가 핵심입니다.',
    careTags: ['안스리움', '벨벳 잎맥', '고습도 환경', '무기질 배합토'],
    growthPeriod: '8개월',
    sunlightLevel: '반양지',
    waterCycle: '속흙까지 마르면',
    difficulty: '보통',
    likesCount: 312,
    likedByMe: false,
    bookmarksCount: 120,
    bookmarkedByMe: false,
    spaceType: '베란다 정원',
    careTipSnippet: '직사광선에 노출되면 두꺼운 벨벳 잎이 타서 갈색으로 변하므로 반드시 레이스 커튼을 투과한 부드러운 산란광을 맞춰주세요.',
    createdAt: '1일 전',
    comments: []
  },
  {
    id: 'post-6',
    title: '베란다 온실에서 피어난 앤틱 잉글리시 로즈 줄리엣',
    plantName: '잉글리시 로즈 줄리엣',
    scientificName: 'Rosa "Juliet"',
    category: 'flower',
    categoryLabel: '절화·초화 서가',
    catalogNo: 'LIB-FL-0530',
    author: {
      name: '로즈가든 지은',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      badge: '장미 정원사',
      location: '베란다 정원'
    },
    imageUrl: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1200&q=85',
    content: '수백 장의 꽃잎이 소용돌이치듯 피어나는 줄리엣 장미입니다. 살구빛 복숭아 색감이 차분한 서재의 목재 가구들과 어우러져 한 폭의 유화 같은 느낌을 줍니다. 개화기에는 2주에 한 번씩 인산 성분이 높은 액체 비료를 엷게 희석해 주고 있어요.',
    careTags: ['사계장미', '살구빛 로즈', '통풍 필수', '개화 비료'],
    growthPeriod: '2년차 장미',
    sunlightLevel: '양지',
    waterCycle: '겉흙 마르면 즉시',
    difficulty: '보통',
    likesCount: 265,
    likedByMe: false,
    bookmarksCount: 110,
    bookmarkedByMe: false,
    spaceType: '베란다 정원',
    careTipSnippet: '장미는 통풍이 부족하면 흰가루병이 생기기 쉬우므로, 물을 줄 때 잎에 닿지 않게 흙에만 조심스럽게 관수해 주세요.',
    createdAt: '2일 전',
    comments: []
  }
];

export const BOTANICAL_ARCHIVE: BotanicalArchiveItem[] = [
  {
    id: 'arch-1',
    callNumber: 'SEC.01-PL01',
    nameKr: '몬스테라 델리시오사',
    nameSci: 'Monstera deliciosa',
    category: 'plant',
    categoryName: '관엽식물',
    difficulty: '초급',
    shelfRoom: '제1열람실: 열대 관엽 및 공기정화 서가',
    summary: '열대 멕시코 원산의 덩굴성 관엽식물로, 자라면서 잎에 생기는 자연스러운 갈라짐(찢잎)이 아름다운 대표적인 실내 인테리어 식물입니다.',
    imageUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=1000&q=80',
    lightRequirement: '반양지 ~ 밝은 반음지 (직사광선 피하고 창문 투과광 선호)',
    wateringGuide: '봄·여름: 겉흙 2~3cm 마르면 흠뻑 / 가을·겨울: 속흙까지 거의 마르면 관수',
    temperature: '적정 20°C ~ 28°C (최저 12°C 이상 유지)',
    humidity: '50% ~ 70% (건조 시 잎 분무 권장)',
    airPurification: '매우 높음',
    toxicity: '반려동물 주의',
    quotesOrLore: '“스위스 치즈 플랜트”라는 별칭처럼 바람과 빛을 아래 잎까지 통과시키기 위해 스스로 잎에 구멍을 냅니다.',
    careTips: [
      '공중뿌리(기근)가 길어지면 자르지 말고 화분 흙 속으로 유도하거나 코코봉에 고정해 주세요.',
      '잎 표면에 먼지가 쌓이면 광합성을 방해하므로 월 1~2회 젖은 면포로 부드럽게 닦아줍니다.',
      '빛이 너무 부족하면 새잎에 찢어짐 구멍이 생기지 않고 밋밋하게 자라니 밝은 곳으로 옮겨주세요.',
      '수형이 벌어질 때는 수태봉이나 지지대를 세워 벨크로 타이로 가볍게 유인합니다.'
    ],
    seasonalGuide: {
      spring: '성장이 시작되는 시기로 2~3년에 한 번 분갈이하기 좋은 계절입니다.',
      summer: '성장이 가장 왕성하므로 겉흙 마름을 자주 확인하고 통풍에 신경 씁니다.',
      autumn: '성장이 둔화되므로 물주기 간격을 차츰 늘려 과습을 방지합니다.',
      winter: '추위에 약하므로 베란다에서 실내 따뜻한 거실로 이동시키고 찬바람을 피합니다.'
    },
    troubleshoot: [
      {
        symptom: '잎 끝이 검거나 갈색으로 타들어 가요',
        cause: '과습으로 인한 뿌리 호흡 곤란 또는 물 부족',
        solution: '흙 속 수분계를 확인하고, 흙이 축축하다면 통풍을 시키며 물주기를 늦추세요.'
      },
      {
        symptom: '새 잎이 나오는데 구멍이 없어요',
        cause: '식물이 받는 광량 부족 또는 영양 부족',
        solution: '커튼을 거친 밝은 창가로 위치를 옮기고 완효성 고체 비료를 올려줍니다.'
      },
      {
        symptom: '전체적으로 잎이 노랗게 변하고 처져요',
        cause: '뿌리 썩음(과습) 또는 통풍 부족',
        solution: '화분 받침대의 고인 물을 버리고 분갈이 흙의 배수성을 점검하세요.'
      }
    ]
  },
  {
    id: 'arch-2',
    callNumber: 'SEC.01-PL02',
    nameKr: '스킨답서스 (에피프레넘)',
    nameSci: 'Epipremnum aureum',
    category: 'plant',
    categoryName: '관엽식물',
    difficulty: '초급',
    shelfRoom: '제1열람실: 열대 관엽 및 공기정화 서가',
    summary: '초보자도 실패 없이 키울 수 있는 강인한 생명력의 덩굴 식물로, 일산화탄소와 포름알데히드 제거 능력이 매우 우수합니다.',
    imageUrl: 'https://images.unsplash.com/photo-1596724817757-c335e3ca4bfd?auto=format&fit=crop&w=1000&q=80',
    lightRequirement: '반음지 ~ 밝은 실내 (형광등 및 서재 스탠드 조명에서도 적응)',
    wateringGuide: '겉흙이 완전히 마르고 잎에 살짝 힘이 빠졌을 때 듬뿍 관수 (수경재배 가능)',
    temperature: '16°C ~ 25°C (최저 8°C 이상)',
    humidity: '40% ~ 60%',
    airPurification: '매우 높음',
    toxicity: '반려동물 주의',
    quotesOrLore: '“악마의 담쟁이(Devil’s Ivy)”라고 불릴 만큼 어두운 곳에서도 꿋꿋하게 자라나는 회복탄력성의 상징입니다.',
    careTips: [
      '줄기를 마디 단위로 잘라 유리병 물에 꽂아두면 1주일 안에 뿌리가 내립니다.',
      '수경재배 시 2주에 한 번 물을 갈아주고 유리병 안쪽을 깨끗이 씻어줍니다.',
      '햇빛이 너무 없으면 잎의 무늬가 옅어지고 초록색으로 짙어질 수 있습니다.'
    ],
    seasonalGuide: {
      spring: '줄기 끝 순지르기를 해주면 풍성한 곁가지가 돋아납니다.',
      summer: '성장 속도가 빠르므로 수경재배 시 물이 마르지 않게 보충합니다.',
      autumn: '비료 주기를 멈추고 겨울을 준비합니다.',
      winter: '차가운 수돗물을 바로 주지 말고 실온에 반나절 둔 미온수를 줍니다.'
    },
    troubleshoot: [
      {
        symptom: '잎이 힘없이 축 늘어짐',
        cause: '물 부족 또는 과습으로 인한 뿌리 손상',
        solution: '흙이 바짝 말랐다면 저면관수로 30분간 담가두세요.'
      }
    ]
  },
  {
    id: 'arch-3',
    callNumber: 'SEC.02-FL01',
    nameKr: '작약 (피오니)',
    nameSci: 'Paeonia lactiflora',
    category: 'flower',
    categoryName: '절화·초화',
    difficulty: '중급',
    shelfRoom: '제2열람실: 사계절 플로럴 & 절화 보관 서가',
    summary: '‘수줍음’이라는 꽃말을 가진 화려하고 우아한 봄의 여왕. 풍성한 겹꽃과 달콤하고 은은한 향기로 서재와 거실을 화사하게 채워줍니다.',
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=1000&q=80',
    lightRequirement: '절화의 경우 직사광선과 에어컨/히터 바람을 피한 시원한 반양지',
    wateringGuide: '화병 물은 매일 시원한 찬물로 교체, 줄기 끝을 사선으로 1cm씩 커팅',
    temperature: '15°C ~ 22°C (시원할수록 꽃 수명이 길어짐)',
    humidity: '50% ~ 60%',
    airPurification: '해당 없음',
    toxicity: '반려동물 주의',
    quotesOrLore: '고대 그리스에서는 신들의 의사 ‘파에온’이 헤라클레스의 상처를 치료할 때 썼다는 전설이 깃든 식물입니다.',
    careTips: [
      '단단한 몽우리 상태의 겉면에 묻은 끈적한 당분을 미온수로 살짝 헹구면 균일하게 개화합니다.',
      '화병 물에 락스 1~2방울 또는 플라워 푸드(절화 보존제)를 타주면 박테리아 번식을 억제합니다.',
      '물에 잠기는 줄기의 잎사귀는 모두 깔끔히 떼어내야 물이 부패하지 않습니다.'
    ],
    seasonalGuide: {
      spring: '5~6월이 제철로 가장 크고 향기로운 작약을 만날 수 있습니다.',
      summer: '절화 수명이 짧아지므로 화병에 얼음 조각을 띄워 온도를 낮춰줍니다.',
      autumn: '구근 식재 시기로 서리가 내리기 전 배수성 좋은 토양에 심습니다.',
      winter: '구근 상태로 영하의 저온을 겪어야 이듬해 봄 화려한 꽃을 피웁니다.'
    },
    troubleshoot: [
      {
        symptom: '꽃봉오리가 열리지 않고 그대로 말라버려요',
        cause: '꽃봉오리 겉면 꿀샘 굳음 또는 물올림 불량',
        solution: '따뜻한 물에 줄기 끝을 5초간 담근 후 찬물로 옮기고 꿀샘을 씻어주세요.'
      }
    ]
  },
  {
    id: 'arch-4',
    callNumber: 'SEC.02-FL02',
    nameKr: '라넌큘러스 하노이',
    nameSci: 'Ranunculus asiaticus "Hanoi"',
    category: 'flower',
    categoryName: '절화·초화',
    difficulty: '중급',
    shelfRoom: '제2열람실: 사계절 플로럴 & 절화 보관 서가',
    summary: '수백 겹의 종이처럼 얇은 꽃잎이 층층이 겹쳐져 한 송이 장미나 드레스를 연상시키는 은은한 파스텔 핑크빛의 절화입니다.',
    imageUrl: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=80',
    lightRequirement: '은은한 간접광, 직사광선은 꽃잎 탈색 유발',
    wateringGuide: '줄기가 속이 비어있어 무르기 쉬우므로 화병에 물을 3~5cm만 얕게 채우기',
    temperature: '10°C ~ 18°C (저온 선호)',
    humidity: '40% ~ 50%',
    airPurification: '해당 없음',
    toxicity: '반려동물 주의',
    careTips: [
      '줄기가 약하므로 화병에 물을 깊게 채우면 줄기가 썩을 수 있어 얕은 물관리가 필수입니다.',
      '줄기 커팅 시 사선이 아닌 일자(수평)로 잘라 표면적을 줄여 물렁해짐을 방지합니다.'
    ],
    seasonalGuide: {
      spring: '봄철 웨딩과 서재 장식의 메인 플라워로 활용됩니다.',
      summer: '고온에 매우 취약하므로 서늘한 곳에 둡니다.',
      autumn: '구근을 건조 보관 후 깨우는 시기입니다.',
      winter: '겨울부터 봄까지가 가장 싱싱한 절화 시즌입니다.'
    },
    troubleshoot: [
      {
        symptom: '줄기 목이 꺾여 고개를 숙여요',
        cause: '줄기 속 비어있음 및 수분 도달 부족',
        solution: '신문지로 꽃을 단단히 감싼 뒤 깊은 찬물에 2시간 동안 세워 물올림을 하세요.'
      }
    ]
  },
  {
    id: 'arch-5',
    callNumber: 'SEC.03-TR01',
    nameKr: '밀폐형 이끼 보틀 테라리움',
    nameSci: 'Closed Moss Bottle Ecosystem',
    category: 'terrarium',
    categoryName: '테라리움',
    difficulty: '초급',
    shelfRoom: '제3열람실: 밀폐형 비바리움 & 글라스 생태 서가',
    summary: '유리병 내부에서 수분이 증발하고 응결되며 자가 순환하는 독립된 소우주. 책상 위에서 가장 적은 손길로 즐기는 푸른 서재 반려 생태계입니다.',
    imageUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=1000&q=80',
    lightRequirement: '반음지 ~ 약한 간접광 (직사광선 절대 금지! 병 내부가 찜통이 됨)',
    wateringGuide: '2~3개월에 1회, 뚜껑을 열어 증류수나 정수기 물을 2~3회 가볍게 분무',
    temperature: '18°C ~ 24°C (한여름 폭염 시 시원한 곳으로 이동)',
    humidity: '80% ~ 95% (밀폐 상태 유지)',
    airPurification: '보통',
    toxicity: '독성 없음',
    quotesOrLore: '19세기 영국의 의사 너새니얼 워드(Nathaniel Ward)가 나방 고치를 관찰하던 유리병 속에서 우연히 고사리가 자란 데서 시작된 ‘워디언 케이스’의 현대적 형태입니다.',
    careTips: [
      '바닥 배수층(마사토/하이드로볼) - 훈탄/활성탄 정화층 - 수태 - 테라리움 전용 소일층 순서로 레이어링합니다.',
      '수돗물 속 석회질은 유리벽에 흰 얼룩을 남기므로 반드시 증류수나 정수기 물을 사용합니다.',
      '유리벽면에 물방울이 하루 종일 과하게 맺혀 있다면 뚜껑을 30분 열어 수분을 날려주세요.',
      '이끼가 누렇게 뜨면 광량이 과하거나 직사광선을 맞았을 확률이 높으니 즉시 그늘로 옮기세요.'
    ],
    seasonalGuide: {
      spring: '이끼의 초록빛이 가장 짙어지며 환기를 1~2주에 한 번씩 해줍니다.',
      summer: '직사광선과 온도가 높아지면 곰팡이가 생기기 쉬우니 에어컨이 있는 서늘한 방에 둡니다.',
      autumn: '안정적인 생육기로 밀폐 상태를 오래 유지할 수 있습니다.',
      winter: '난방기구 바로 옆이나 찬 외풍이 드는 창가 틈을 피합니다.'
    },
    troubleshoot: [
      {
        symptom: '유리병 안이나 흙 표면에 하얀 솜털(곰팡이)이 생겨요',
        cause: '통풍 부족 및 과도한 수분과 유기물 축적',
        solution: '면봉에 소독용 알코올이나 희석한 과산화수소를 묻혀 닦아내고 뚜껑을 반나절 열어 환기하세요.'
      },
      {
        symptom: '이끼가 갈색으로 변하며 바스락거려요',
        cause: '수분 부족 또는 직사광선 노출에 의한 화상',
        solution: '스프레이로 증류수를 듬뿍 뿌린 뒤 뚜껑을 닫고 직사광선이 닿지 않는 서늘한 그늘에 두세요.'
      }
    ]
  },
  {
    id: 'arch-6',
    callNumber: 'SEC.03-TR02',
    nameKr: '열대 우림 오픈형 팔루다리움 & 테라리움',
    nameSci: 'Open Rainforest Paludarium',
    category: 'terrarium',
    categoryName: '테라리움',
    difficulty: '고급',
    shelfRoom: '제3열람실: 밀폐형 비바리움 & 글라스 생태 서가',
    summary: '유리 수조 상단이 열려 있거나 환기 슬릿이 있어 소형 보석란, 미니 고사리, 유목, 화산석을 입체적으로 조경한 하이엔드 식물 예술입니다.',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80',
    lightRequirement: '식물 생장용 풀스펙트럼 LED 조명 권장 (하루 6~8시간)',
    wateringGuide: '하루 1~2회 미세 미스트 분무기 또는 자동 미스팅 시스템 가동',
    temperature: '20°C ~ 26°C',
    humidity: '70% ~ 85%',
    airPurification: '높음',
    toxicity: '독성 없음',
    careTips: [
      '오픈형 구조이므로 건조해지기 쉬워 아침/저녁 규칙적인 미세 분무가 필요합니다.',
      '유목에 활착시킨 나나나 미니 볼비티스는 뿌리가 마르지 않도록 수태로 감싸주세요.',
      '유리벽면에 흐르는 물때는 매주 극세사 타월로 닦아내어 투명도를 유지합니다.'
    ],
    seasonalGuide: {
      spring: '새로운 열대 초본 식물을 추가 식재하기에 적합합니다.',
      summer: '고온 다습으로 인한 뿌리 썩음을 방지하기 위해 미니 쿨링팬을 가동합니다.',
      autumn: '성장 균형을 맞추기 위해 웃자란 잎사귀들을 정밀 가위로 트리밍합니다.',
      winter: '실내 난방으로 습도가 급격히 떨어지므로 유리 덮개로 개구부를 좁혀줍니다.'
    },
    troubleshoot: [
      {
        symptom: '유목에 흰 균사가 퍼지고 있어요',
        cause: '초기 유목의 잔류 유기물과 높은 습도',
        solution: '톡토기(Springtails) 같은 친환경 청소 생물을 투입하거나 핀셋으로 걷어내고 환기합니다.'
      }
    ]
  }
];

export const CLINIC_DIAGNOSES: ClinicDiagnosis[] = [
  {
    id: 'cl-1',
    targetCategory: 'plant',
    symptom: '잎 끝과 가장자리가 갈색으로 바삭하게 타들어 갈 때',
    tag: '잎 끝 마름',
    urgency: '주의',
    cause: '실내 공중 습도 부족(건조함), 수돗물 염소 축적, 또는 관수 주기 불균형',
    prescription: '공중 습도 보충 및 수돗물 잔류 염소 제거 후 관수',
    steps: [
      '1. 타버린 갈색 부위는 소독된 가위로 잎의 원래 모양을 따라 약간의 여유를 두고 잘라냅니다.',
      '2. 수돗물은 하루 전에 받아 염소를 날려보낸 뒤 실온 온도로 급수하세요.',
      '3. 잎 주변에 하루 1~2회 미세 분무를 해주거나 가습기 반경 1m 이내에 배치합니다.'
    ],
    prevention: '에어컨이나 히터 바람이 직접 닿는 자리를 피하고, 겨울철 난방 시 습도계를 50% 이상으로 유지하세요.'
  },
  {
    id: 'cl-2',
    targetCategory: 'plant',
    symptom: '아래쪽 잎부터 전체적으로 노랗게 물러지며 떨어질 때',
    tag: '과습 및 뿌리 썩음',
    urgency: '경고',
    cause: '화분 속 흙의 배수 불량, 너무 잦은 물주기로 인한 뿌리 산소 결핍',
    prescription: '긴급 단수 및 통풍 극대화, 필요시 배수성 흙으로 분갈이',
    steps: [
      '1. 즉시 물주기를 중단하고 화분 받침대의 고인 물을 비웁니다.',
      '2. 나무젓가락으로 흙을 찔러 속흙의 습기를 확인하고, 젓가락으로 흙 사이사이 숨구멍을 뚫어줍니다.',
      '3. 서큘레이터를 화분 쪽으로 회전시켜 화분 겉면과 흙의 증발을 돕습니다.',
      '4. 냄새가 나거나 줄기가 물렀다면 화분에서 꺼내 썩은 갈색 뿌리를 잘라내고 펄라이트가 30% 이상 섞인 흙으로 재식재합니다.'
    ],
    prevention: '반드시 "겉흙이 마른 것을 눈과 손가락으로 확인한 후" 관수하는 습관을 들이세요.'
  },
  {
    id: 'cl-3',
    targetCategory: 'terrarium',
    symptom: '테라리움 유리벽 안쪽에 하얀 곰팡이 솜털이 피었을 때',
    tag: '테라리움 곰팡이',
    urgency: '경고',
    cause: '과도한 수분 정체, 공기 순환 부족, 식재 시 묻어난 유기물 찌꺼기',
    prescription: '물리적 제거 및 과산화수소 스팟 치료, 뚜껑 개방 환기',
    steps: [
      '1. 멸균 면봉이나 핀셋을 사용하여 하얀 곰팡이 덩어리를 조심스럽게 걷어냅니다.',
      '2. 약국용 소독용 과산화수소를 물과 1:4 비율로 희석하여 면봉으로 해당 부위에 톡톡 찍어 바릅니다.',
      '3. 유리병 뚜껑을 6~12시간 정도 완전히 열어 내부의 과습을 적절히 날려줍니다.'
    ],
    prevention: '테라리움 제작 시 활성탄 층을 1cm 이상 깔고, 빗물이나 증류수만 사용하세요.'
  },
  {
    id: 'cl-4',
    targetCategory: 'flower',
    symptom: '화병에 꽂은 절화 꽃봉오리가 피지 못하고 목이 꺾일 때',
    tag: '절화 도관 막힘',
    urgency: '주의',
    cause: '공기가 줄기 도관으로 유입되었거나 세균 번식으로 물관이 막혀 물을 빨아들이지 못함',
    prescription: '물속 자르기(Deep Cutting)와 열탕 소독 물올림',
    steps: [
      '1. 세면대나 대야에 물을 가득 받고, 물속에서 줄기 끝을 45도 각도로 사선 커팅합니다.',
      '2. 꽃송이 전체를 신문지나 한지로 고깔 모양으로 단단히 감싸 빛을 차단하고 똑바로 세웁니다.',
      '3. 줄기 끝 2cm를 80도 뜨거운 물에 10초간 담갔다가 즉시 차가운 얼음물 화병에 꽂아둡니다(열탕처리).',
      '4. 2~3시간 후 물이 오르면 다시 빳빳하게 고개를 듭니다.'
    ],
    prevention: '화병은 세제로 뽀득뽀득 씻고, 물 500ml당 락스 1방울을 타서 세균 증식을 막으세요.'
  }
];

export const INITIAL_MY_GARDEN: GardenJournalItem[] = [
  {
    id: 'my-1',
    plantName: '서재 보스턴 고사리',
    category: 'plant',
    imageUrl: 'https://images.unsplash.com/photo-1596724817757-c335e3ca4bfd?auto=format&fit=crop&w=600&q=80',
    adoptedDate: '2025.04.12',
    lastWatered: '2026.08.21',
    waterIntervalDays: 4,
    location: '서재 책장 상단',
    notes: '초록 잎이 하늘하늘 늘어져 책장 분위기와 잘 맞음. 매일 아침 분무 중.'
  },
  {
    id: 'my-2',
    plantName: '원형 플라스크 비단이끼 테라리움',
    category: 'terrarium',
    imageUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
    adoptedDate: '2026.01.10',
    lastWatered: '2026.07.15',
    waterIntervalDays: 60,
    location: '앤틱 스탠드 옆',
    notes: '밀폐 상태 완벽. 수증기 맺힘 상태 양호.'
  }
];
