export const sectionIds = [
  'hero',
  'about',
  'curriculum',
  'campus',
  'pachinko',
  'contact',
] as const;

export type SectionId = (typeof sectionIds)[number];

export type CurriculumPillar = {
  id: string;
  title: string;
  description: string;
  color: string;
};

export type CampusAsset = {
  id: string;
  title: string;
  src: string;
  alt: string;
  caption: string;
  sourceUrl: string;
};

export type LinkCard = {
  id: string;
  label: string;
  description: string;
  url: string;
};

export type PachinkoTopic = {
  id: string;
  label: string;
  jackpotTitle: string;
  description: string;
  targetSectionId: SectionId;
};

export type SiteContent = {
  hero: {
    title: string;
    subtitle: string;
    lead: string;
  };
  about: {
    philosophy: string;
    locationLabel: string;
    locationText: string;
  };
  curriculum: CurriculumPillar[];
  campus: CampusAsset[];
  links: LinkCard[];
  pachinkoTopics: PachinkoTopic[];
};

export const content: SiteContent = {
  hero: {
    title: '神山まるごと高専',
    subtitle: 'Kamiyama Advanced Technical College',
    lead:
      'テクノロジー・デザイン・起業家精神を横断し、社会実装まで駆け抜ける学びの場。',
  },
  about: {
    philosophy:
      '地域に根ざしながら世界へひらく。ものづくりだけでなく、問いを立てる力と仲間と創る力を育てる。',
    locationLabel: '所在地',
    locationText: '徳島県名西郡神山町（四国の山々に囲まれた学びのフィールド）',
  },
  curriculum: [
    {
      id: 'tech',
      title: 'Technology',
      description: 'ソフトウェア・ハードウェア・AIを横断し、実装と検証を繰り返す。',
      color: '#2ba47d',
    },
    {
      id: 'design',
      title: 'Design',
      description: '課題発見から体験設計まで、価値の届き方をデザインする。',
      color: '#d26441',
    },
    {
      id: 'entrepreneur',
      title: 'Entrepreneurship',
      description: '仮説検証を高速に回し、社会に通用するプロダクトへ育てる。',
      color: '#4477d4',
    },
  ],
  campus: [
    {
      id: 'campus-1',
      title: '学びのアトリエ',
      src: '/ghcp-school-intro-kosuke/assets/campus-1.svg',
      alt: '学びのアトリエを示すプレースホルダ画像',
      caption: '出典: 仮プレースホルダ（本番素材は公式許諾後に差し替え）',
      sourceUrl: 'https://kamiyama.ac.jp/',
    },
    {
      id: 'campus-2',
      title: '試作ラボ',
      src: '/ghcp-school-intro-kosuke/assets/campus-2.svg',
      alt: '試作ラボを示すプレースホルダ画像',
      caption: '出典: 仮プレースホルダ（本番素材は公式許諾後に差し替え）',
      sourceUrl: 'https://kamiyama.ac.jp/',
    },
    {
      id: 'campus-3',
      title: 'コモンスペース',
      src: '/ghcp-school-intro-kosuke/assets/campus-3.svg',
      alt: 'コモンスペースを示すプレースホルダ画像',
      caption: '出典: 仮プレースホルダ（本番素材は公式許諾後に差し替え）',
      sourceUrl: 'https://kamiyama.ac.jp/',
    },
  ],
  links: [
    {
      id: 'official',
      label: '公式サイト',
      description: '学校情報・入試情報・最新ニュース',
      url: 'https://kamiyama.ac.jp/',
    },
    {
      id: 'x',
      label: 'X (旧Twitter)',
      description: 'イベント・日々の活動の発信',
      url: 'https://x.com/',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      description: 'キャンパスの雰囲気や写真投稿',
      url: 'https://www.instagram.com/',
    },
  ],
  pachinkoTopics: [
    {
      id: 'about',
      label: '学校理念',
      jackpotTitle: '大当り! 学校理念へジャンプ',
      description: '神山で学ぶ意味と教育思想をチェック。',
      targetSectionId: 'about',
    },
    {
      id: 'curriculum',
      label: 'カリキュラム',
      jackpotTitle: 'FEVER! カリキュラムへジャンプ',
      description: '3つの学びの柱をまとめて確認。',
      targetSectionId: 'curriculum',
    },
    {
      id: 'campus',
      label: 'キャンパス',
      jackpotTitle: 'JACKPOT! 施設紹介へジャンプ',
      description: '施設ギャラリーと出典情報を閲覧。',
      targetSectionId: 'campus',
    },
    {
      id: 'contact',
      label: '公式リンク',
      jackpotTitle: 'BONUS! 公式リンクへジャンプ',
      description: '公式情報源へすぐアクセス。',
      targetSectionId: 'contact',
    },
  ],
};
