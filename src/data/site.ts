export const siteMeta = {
  title: '神山高専紹介サイト',
  description: '神山まるごと高専の公式情報をもとにした紹介サイト'
};

export const navigation = [
  { label: 'トップ', path: '' },
  { label: '学校概要', path: 'about/' },
  { label: '学び', path: 'learning/' },
  { label: '入試・アクセス', path: 'admissions-access/' }
] as const;

export const externalLinks = {
  official: {
    label: '神山まるごと高専 公式サイト',
    url: 'https://kamiyama.ac.jp/'
  },
  about: {
    label: '学校について',
    url: 'https://kamiyama.ac.jp/about/'
  },
  learning: {
    label: '学びについて',
    url: 'https://kamiyama.ac.jp/learn/'
  },
  admissions: {
    label: '入試情報',
    url: 'https://kamiyama.ac.jp/admissions/'
  },
  access: {
    label: 'アクセス',
    url: 'https://kamiyama.ac.jp/access/'
  }
} as const;

export const sectionHeadings = {
  home: {
    intro: 'このサイトについて',
    pages: 'ページ一覧',
    links: '公式情報への導線'
  },
  about: {
    outline: '学校概要',
    philosophy: '教育の方向性',
    community: '地域とのつながり'
  },
  learning: {
    curriculum: '学びの全体像',
    project: 'プロジェクト型学習',
    growth: '育てたい力'
  },
  admissionsAccess: {
    admissions: '入試の確認方法',
    access: 'アクセス情報',
    caution: '確認時の注意'
  }
} as const;

export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

export function normalizePathForActive(path = ''): string {
  const cleaned = path.replace(/^\/+|\/+$/g, '');
  return cleaned.length === 0 ? '/' : `/${cleaned}/`;
}
