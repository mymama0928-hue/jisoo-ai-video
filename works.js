// 작품 데이터. 순서를 바꾸면 슬라이드 순서도 바뀝니다.
// cuts는 오른쪽 장면 사진 3장의 영상 속 시각(초)입니다. 사진 파일은 media/작품id_1~3.jpg 입니다.
window.WORKS = [
  { id: 'reel', ratio: '16/9', title: ['쇼릴'], sub: '40초',
    text: '영화, 숏드라마, 캐릭터 릴스, 공모전 영상, 뮤직비디오에서 고른 장면을 이었습니다. 기획, 이미지, 영상, 편집까지 한 편을 끝까지 만듭니다.',
    facts: [], cuts: [39.2, 8.2, 15.6] },

  { id: 'moon', ratio: '16/9', title: ['달이 정한 연'], sub: '영화, 3분 45초',
    text: '원수 가문의 두 연인이 네 번의 만월을 지나 한 쌍의 나비가 되어 달로 날아오르는 중화풍 판타지 로맨스. 각본, 연출, 영상 생성, 음악, 편집, 홍보 페이지까지 혼자 만들었습니다.',
    facts: [['화면비', '21:9 시네마스코프'], ['주제곡', '「化蝶飞向月中」']], link: ['영화 홍보 페이지 열기', 'https://mymama0928-hue.github.io/moon-fated-bond/'],
    tools: ['Midjourney', 'ChatGPT', 'Seedance', 'Suno', 'CapCut'], cuts: [48, 105.5, 192] },

  { id: 'croc', title: ['Korean', 'Croc Family'], label: 'Korean Croc Family', sub: '캐릭터 계정',
    text: '악어 가족이 벌이는 집안 소동을 짧은 릴스로 만듭니다. 캐릭터 디자인부터 연출, 편집, 계정 운영까지 직접 합니다.',
    facts: [['커피 닦기 조회수', '909만'], ['커피 닦기 공유', '15.3만'], ['팔로워', '1.2만']],
    note: '조회수와 공유는 2026.12.08 인사이트, 팔로워는 2026.12.03 공개 프로필 기준. 커피 닦기는 참고 영상의 장면 구성을 자체 캐릭터로 다시 연출한 릴스입니다.',
    tools: ['GPT Image', 'Seedance'], count: { Seedance: 2 },
    set: [['coffee', '커피 닦기'], ['chicken', '한밤의 치킨'], ['laundry', '꼬리가 고자질']],
    cast: ['골대 위의 악미란', '케첩 뿌리는 악동식', '눈을 가린 악미란'] },

  { id: 'hand', title: ['직접 그린 원화가', '영상이 되기까지'], label: '원화에서 영상까지', sub: '캐릭터 원화',
    text: '와콤 태블릿과 포토샵으로 캐릭터와 콘티를 직접 그립니다. 그 그림으로 캐릭터를 확정하고 영상까지 이어 갑니다.',
    facts: [], note: '「보였다면 멈췄을 겁니다」는 AI 교통안전 홍보작품 공모전 출품작입니다.',
    link: ['캐릭터 포트폴리오 열기', 'https://mymama0928-hue.github.io/character-portfolio/'],
    tools: ['와콤', 'Photoshop', 'GPT Image', 'Seedance', 'Suno'], count: { '와콤': 3, Photoshop: 3, 'GPT Image': 3, Seedance: 2, Suno: 2 },
    set: [['lemon', '레몬소녀', '레몬 옷을 입은 소녀 원화'], ['traffic', '보였다면 멈췄을 겁니다', '자전거 탄 아이와 곰 운전자 원화'], ['flight', '출근 비행', '날개 단 소녀의 콘티 세 컷']] },

  { id: 'hanjang', ratio: '9/16', title: ['한장이'], sub: '캐릭터 IP, 이모티콘 24종',
    text: '누가 뭘 쓰든 다 받아 적어 주는 소심한 종이 요정입니다. 이모티콘 24종을 직접 그려 OGQ에 제출했고, 같은 원화를 경기도서관 캐릭터로 확장해 30초 숏폼을 만들었습니다.',
    facts: [], note: '경기도서관 영상은 캐릭터 IP 제안용으로 만든 것입니다.', sheet: '한장이 이모티콘 24종',
    tools: ['와콤', 'Photoshop', 'GPT Image', 'Seedance'] },

  // 비공개 작품: secret 숫자만큼 흐린 그림(media/veil_*.jpg)으로 자리를 채웁니다. 제목과 내용은 쓰지 않습니다.
  { id: 'drama', ratio: '9/16', title: ['AI 숏폼 드라마'], sub: '비공개, 제작 중',
    text: '지금 제작하고 있는 작품입니다. 공개할 수 없는 사정이 있어 제목과 내용, 장면을 가려 두었습니다.',
    facts: [], secret: 'main' },

  { id: 'stills', title: ['숏폼 드라마', '장면 사진'], label: '숏폼 드라마 장면 사진', sub: '비공개',
    text: '같은 작품의 장면 사진이라 함께 가려 두었습니다.', facts: [], secret: 15 },

  { id: 'gimcheon', ratio: '9/20', title: ['사진첩 속', '아랫장터'], sub: '공모전 장려상 수상작',
    text: '휴대폰 사진첩을 넘기면 김천 아랫장터의 하루가 움직이고, 1954년의 같은 자리가 열립니다.',
    facts: [['수상', '2026 김천 삼색이수 AI 영상 공모전 장려상']], tools: ['Suno', 'Seedream', 'Seedance'], cuts: [9.2, 33.6, 45.8] },

  { id: 'gwangmyeong', ratio: '16/9', title: ['한 획, 광명'], sub: '공모전 출품작',
    text: '붓이 그은 한 획이 철길이 되고, 대동여지도 위에서 광명역의 노선으로 뻗습니다. 지도와 노선은 코드로 만든 모션그래픽입니다.',
    facts: [['출품', 'KTX광명역 AI 영상 공모전']], tools: ['Seedance', 'Nano Banana', 'GPT Image', 'Claude'], cuts: [3, 26.8, 56.5] },

  { id: 'ceramic', ratio: '9/16', title: ['세라믹이', '사라진 세상'], sub: '공모전 출품작',
    text: '휴대폰, 자동차, 반도체에서 세라믹이 하나씩 부서져 사라지는 하루.',
    facts: [['출품', '세라믹 AI 영상 공모전']], cuts: [12.5, 27.5, 32.5] },

  { id: 'gyeongsan', ratio: '16/9', title: ['먼저 온 AI'], sub: '공모전 출품작',
    text: '한국말을 모르던 여행자가 경산에서 원효, 설총, 일연의 이야기를 만납니다.',
    facts: [['출품', '경산 공모전']], cuts: [4.5, 31.5, 67.4] },

  { id: 'sundae', ratio: '16/9', title: ['SUNDAE RUN'], sub: '공모전 출품작',
    text: '순대 메뉴를 모으며 한옥 골목을 달리는 게임 화면 형식의 30초 광고.',
    facts: [['출품', '순대실록 공모전']], cuts: [1.5, 7.5, 16.5] },

  { id: 'flower', ratio: '16/9', title: ['꽃이 꽃을', '피웁니다'], sub: '공모전 출품작',
    text: '농가가 함께 모은 몫을 빛나는 꽃잎으로 보여주는 30초 홍보영상.',
    facts: [['출품', '화훼자조금 AI 영상 공모전']], tools: ['Midjourney', 'Seedream', 'Seedance', 'Suno'], cuts: [4.4, 13.3, 25.1] },

  { id: 'ybm', ratio: '9/16', title: ['YBM 부스터'], sub: '교재 광고, 30초',
    text: '1969년 하숙집 텔레비전 앞에서 시작하는 영어 교재 광고.',
    facts: [['구분', 'YBM 부스터 AI 영상 공모전용 제작']], tools: ['Seedream', 'Seedance', 'Suno', 'CapCut'], cuts: [1.5, 16.5, 25.4] },

  { id: 'sugar', ratio: '16/9', title: ['녹지 않는', '오후'], sub: '뮤직비디오',
    text: '중력이 사라진 디저트 가게를 유영하는 소녀의 뮤직비디오. 주인공 슈가소녀는 제 아바타이기도 합니다.',
    facts: [['주제곡', 'Macaron Sky'], ['구분', '개인 작품']], tools: ['Midjourney', 'Suno'], cuts: [9.8, 21.6, 33.4] }
];

// 제작 과정: 「사진첩 속 아랫장터」 기획안 콘티 문장과 실제 생성 클립
window.STEPS = [
  { v: 'g02', plan: '아랫장터 골목 입구 셀카. 셋이 고개를 맞대고 웃고, 뒤로 장터 골목이 보인다.' },
  { v: 'g03', plan: '건어물 가게 앞 셀카. 할머니가 뒤에 있고, 간고등어와 명태가 매달려 있다.' },
  { v: 'g05', plan: '목공 체험. 대패질을 하고 나무 부스러기가 말려 나온다.' },
  { v: 'g10', plan: '흑백 사진이 열린다. 1954년 상인들이 새 시장 기둥을 세운다.' }
];
