export type Language = 'jp' | 'en';

interface NavT {
  features: string;
  howItWorks: string;
  download: string;
  pricing: string;
  tryApp: string;
}

interface HeroT {
  subtitle: string;
  title: string;
  titleAccent: string;
  description: string;
  cta1: string;
  cta2: string;
}

interface StatementT {
  label: string;
  text: string;
  highlight: string;
  sub: string;
}

interface ServiceItem {
  tag: string;
  icon: string;
  title: string;
  description: string;
  cta: string;
}

interface ServicesT {
  sectionLabel: string;
  title: string;
  subtitle: string;
  items: ServiceItem[];
}

interface FeatureDetailItem {
  category: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
  image: string;
}

interface FeatureDetailT {
  items: FeatureDetailItem[];
}

interface HowItWorksStep {
  number: string;
  icon: string;
  title: string;
  description: string;
}

interface HowItWorksT {
  sectionLabel: string;
  title: string;
  subtitle: string;
  steps: HowItWorksStep[];
}

interface ShowcaseCard {
  tag: string;
  title: string;
  description: string;
  image: string;
}

interface GuideShowcaseT {
  sectionLabel: string;
  title: string;
  subtitle: string;
  cards: ShowcaseCard[];
}

interface PricingPlan {
  duration: string;
  price: string;
  perUnit: string;
  badge?: string;
}

interface PricingTier {
  label: string;
  icon: string;
  note: string;
  plans: PricingPlan[];
}

interface PricingT {
  sectionLabel: string;
  title: string;
  subtitle: string;
  tiers: PricingTier[];
}

interface AppDownloadT {
  sectionLabel: string;
  title: string;
  subtitle: string;
  cta: string;
  note: string;
}

interface FooterT {
  description: string;
  productTitle: string;
  productLinks: { label: string; href: string; useAppUrl?: boolean }[];
  legalTitle: string;
  legalLinks: { label: string; href: string; internal?: boolean }[];
  techTitle: string;
  techItems: string[];
  copyright: string;
  cookieSettings: string;
}

export interface TranslationType {
  nav: NavT;
  hero: HeroT;
  statement: StatementT;
  services: ServicesT;
  featureDetail: FeatureDetailT;
  howItWorks: HowItWorksT;
  guideShowcase: GuideShowcaseT;
  pricing: PricingT;
  appDownload: AppDownloadT;
  footer: FooterT;
}

const jp: TranslationType = {
  nav: {
    features: '機能',
    howItWorks: '使い方',
    download: 'ダウンロード',
    pricing: '料金体系',
    tryApp: 'アプリを試す',
  },
  hero: {
    subtitle: 'すべての旅人のための、AIガイド',
    title: '世界を、',
    titleAccent: 'AIの目で解き明かす。',
    description:
      'カメラをかざすだけで、目の前の建物・景色・看板をAIがリアルタイムで解説。プロのガイドが隣にいるような旅体験を、すべての人に。',
    cta1: 'アプリを試す（無料）',
    cta2: '詳しく見る',
  },
  statement: {
    label: 'Tour Guide for ALL とは',
    text: '想像してほしい。ガイドブックも、現地ガイドも不要な旅を—',
    highlight: 'AIが、あなたの旅の全てに答える。',
    sub: 'スマートフォンのカメラを向けるだけ。建物の歴史、看板の意味、近くのグルメ情報まで、AIがリアルタイムで解説します。言語の壁も、知識の壁も、もう関係ない。',
  },
  services: {
    sectionLabel: 'OUR CAPABILITIES',
    title: 'すべての旅を、博物館体験に。',
    subtitle: 'Tour Guide for ALL が提供する4つの力。カメラ1つで、世界中どこでも使えます。',
    items: [
      {
        tag: 'VISION AI',
        icon: '📷',
        title: 'カメラで瞬時に解説',
        description: 'スマホカメラで周囲を映すだけで、AIが建物・史跡・看板をリアルタイムに認識。GPS情報と組み合わせて、正確で深みのある解説を提供します。',
        cta: 'MORE DETAIL',
      },
      {
        tag: 'AUDIO GUIDE',
        icon: '🎧',
        title: '耳で旅する、ハンズフリー',
        description: 'AIが生成した解説を自然な音声で読み上げ。スマートフォンをポケットに入れたまま、歩きながら耳で旅を楽しめます。',
        cta: 'MORE DETAIL',
      },
      {
        tag: 'AI CHAT',
        icon: '💬',
        title: '何でも聞ける旅のコンパニオン',
        description: '「この建物はいつ建てられたの？」「近くのおすすめランチは？」——会話の文脈を理解するAIが、ガイドブックにはない答えを返します。',
        cta: 'MORE DETAIL',
      },
      {
        tag: 'MULTILINGUAL',
        icon: '🌏',
        title: '言語の壁をゼロに',
        description: '看板・メニュー・掲示物をカメラで映すだけで即時翻訳。日本語・英語・中国語（簡体・繁体）に対応し、世界中で使えます。',
        cta: 'MORE DETAIL',
      },
    ],
  },
  featureDetail: {
    items: [
      {
        category: 'CAMERA',
        tag: 'Vision AI',
        title: 'カメラをかざすだけで解説',
        description:
          'スマートフォンのカメラで周囲を映すだけで、AIが建物・史跡・看板をリアルタイムに認識。現在地情報と組み合わせて、正確で深みのある解説をお届けします。Gemini 3.0 Flash が搭載されており、数秒で詳細な情報を取得できます。',
        points: [
          'リアルタイムの映像解析',
          '現在地と連動した解説',
          '多言語対応（日英中）',
          'Gemini 3.0 Flash 搭載',
        ],
        image: '/images/feature_vision.png',
      },
      {
        category: 'AUDIO',
        tag: 'Audio Guide',
        title: '画面を見なくても楽しめる音声ガイド',
        description:
          'AIが生成した解説を、自然な音声で読み上げ。スマートフォンをポケットに入れたまま、歩きながら耳で旅を楽しめます。ハンズフリーで、景色に集中できます。速度調整やバックグラウンド再生にも対応。',
        points: [
          '自然な日本語音声合成',
          'ハンズフリーで探索',
          '速度調整対応',
          'バックグラウンド再生',
        ],
        image: '/images/feature_voice.png',
      },
      {
        category: 'CHAT',
        tag: 'AI Chat',
        title: '気になったことを何でも聞ける',
        description:
          '「この建物はいつ建てられたの？」「近くのおすすめランチは？」—会話の流れを理解するAIが、ガイドブックでは見つからない答えをリアルタイムで返します。追加質問にも対応しています。',
        points: [
          '会話履歴を記憶',
          '追加質問に対応',
          '観光地・グルメ・文化まで',
          'オフライン部分対応',
        ],
        image: '/images/feature_chat.png',
      },
    ],
  },
  howItWorks: {
    sectionLabel: 'HOW IT WORKS',
    title: '使い方はとてもシンプル',
    subtitle: 'アプリを開いてカメラを向けるだけ。あとはAIが全部やってくれます。',
    steps: [
      {
        number: '01',
        icon: '📍',
        title: 'カメラを向ける',
        description:
          'アプリを開き、気になる建物・景色・看板にカメラを向けます。GPSで現在地を自動取得。',
      },
      {
        number: '02',
        icon: '⚡',
        title: 'AIが瞬時に解析',
        description:
          'Gemini AIが映像と位置情報を組み合わせて解析。数秒で詳細な解説を生成します。',
      },
      {
        number: '03',
        icon: '🎙️',
        title: '音声＆チャットで深掘り',
        description:
          '解説は音声で読み上げ。さらに気になることがあればチャットで何でも質問できます。',
      },
    ],
  },
  guideShowcase: {
    sectionLabel: 'AI MODES',
    title: '旅のスタイルに合わせて選べる、AIモード',
    subtitle: 'その場の目的に合わせてモードを切り替えるだけ。',
    cards: [
      {
        tag: 'Local Guide',
        title: 'ローカルガイドモード',
        description:
          '観光スポット・グルメ・交通情報を親しみやすくコンパクトに。初めての土地でも迷わない。',
        image: '/images/feature_vision.png',
      },
      {
        tag: 'History Buff',
        title: '歴史探訪モード',
        description:
          '建物の建築様式・歴史的背景・文化的意義を深く掘り下げ。歴史ファンに最適。',
        image: '/images/about_bg.png',
      },
      {
        tag: 'Translator',
        title: '翻訳モード',
        description:
          '看板・メニュー・掲示物をカメラで映すだけで即時翻訳。言葉の壁をゼロに。',
        image: '/images/feature_chat.png',
      },
      {
        tag: 'AI Chat',
        title: '対話型チャット',
        description:
          '何でも聞ける旅のコンパニオン。会話の文脈を理解して、的確な答えを返します。',
        image: '/images/feature_voice.png',
      },
    ],
  },
  pricing: {
    sectionLabel: 'PRICING',
    title: 'シンプルな料金体系。',
    subtitle: '旅のスタイルに合わせて選べる、1日・3日・5日プラン。個人でも、家族でも。',
    tiers: [
      {
        label: '個人向け',
        icon: '👤',
        note: '1人あたりの料金',
        plans: [
          {
            duration: '1日プラン',
            price: '¥500',
            perUnit: '500円 / 日',
          },
          {
            duration: '3日プラン',
            price: '¥1,200',
            perUnit: '400円 / 日',
            badge: 'おすすめ',
          },
          {
            duration: '5日プラン',
            price: '¥1,800',
            perUnit: '360円 / 日',
          },
        ],
      },
      {
        label: 'ファミリー向け',
        icon: '👨‍👩‍👧‍👦',
        note: '最大5人まで利用可能',
        plans: [
          {
            duration: '1日プラン',
            price: '¥1,200',
            perUnit: '240円 / 人（5人時）',
          },
          {
            duration: '3日プラン',
            price: '¥2,800',
            perUnit: '560円 / 人（5人時）',
            badge: 'おすすめ',
          },
          {
            duration: '5日プラン',
            price: '¥4,200',
            perUnit: '840円 / 人（5人時）',
          },
        ],
      },
    ],
  },
  appDownload: {
    sectionLabel: 'GET STARTED',
    title: 'あなたの旅を、もっと深く。',
    subtitle:
      'Tour Guide for ALL は、すべての旅人のためのAIガイドです。インストール不要、ブラウザですぐに使えます。',
    cta: 'アプリを今すぐ試す',
    note: 'iOS / Android ブラウザ対応　•　インストール不要',
  },
  footer: {
    description:
      'AIカメラで世界を解き明かす、すべての旅人のためのスマートガイド。',
    productTitle: 'プロダクト',
    productLinks: [
      { label: '機能', href: '#features' },
      { label: '使い方', href: '#how-it-works' },
      { label: 'AIモード', href: '#showcase' },
      { label: 'アプリを試す', href: '', useAppUrl: true },
    ],
    legalTitle: '法的情報',
    legalLinks: [
      { label: '特定商取引法に基づく表記', href: '/legal/tokusho', internal: true },
      { label: 'プライバシーポリシー', href: '/legal/privacy', internal: true },
      { label: '利用規約', href: '/legal/terms', internal: true },
      { label: '返金ポリシー', href: '/legal/refund', internal: true },
    ],
    techTitle: 'テクノロジー',
    techItems: [
      'Gemini 3.0 Flash (Google)',
      'Google Maps Platform',
      'React + Vite',
      'Web Speech API',
    ],
    copyright: '© 2025 Tour Guide for ALL. All rights reserved.',
    cookieSettings: 'Cookie設定',
  },
};

const en: TranslationType = {
  nav: {
    features: 'Features',
    howItWorks: 'How It Works',
    download: 'Download',
    pricing: 'Pricing',
    tryApp: 'Try the App',
  },
  hero: {
    subtitle: 'The AI guide for every traveler',
    title: 'Explore the world ',
    titleAccent: 'through AI eyes.',
    description:
      'Just point your camera at any landmark, sign, or scenery — AI instantly explains it in real time. Like having a professional guide right beside you, everywhere you go.',
    cta1: 'Try the App (Free)',
    cta2: 'Learn More',
  },
  statement: {
    label: 'WHAT IS TOUR GUIDE FOR ALL',
    text: 'Imagine a journey with no guidebooks, no tour guides needed — ',
    highlight: 'AI answers everything.',
    sub: 'Just point your smartphone camera. The history of buildings, the meaning of signs, nearby dining recommendations — AI explains it all in real time. No language barrier. No knowledge barrier. No limits.',
  },
  services: {
    sectionLabel: 'OUR CAPABILITIES',
    title: 'Turn every destination into a museum.',
    subtitle: 'Four powerful capabilities. One camera. Works anywhere in the world.',
    items: [
      {
        tag: 'VISION AI',
        icon: '📷',
        title: 'Instant explanations from your camera',
        description: 'Point your camera and AI recognizes buildings, landmarks, and signs in real time — combining live video with GPS location to deliver accurate, contextual explanations.',
        cta: 'MORE DETAIL',
      },
      {
        tag: 'AUDIO GUIDE',
        icon: '🎧',
        title: 'Explore hands-free with audio',
        description: 'AI narrates everything in natural speech. Keep your phone in your pocket and let your ears guide you — so your eyes can stay on the scenery.',
        cta: 'MORE DETAIL',
      },
      {
        tag: 'AI CHAT',
        icon: '💬',
        title: 'Ask anything, anytime',
        description: '"When was this built?" "What\'s good to eat nearby?" — The AI remembers your conversation and gives you answers that no guidebook can provide.',
        cta: 'MORE DETAIL',
      },
      {
        tag: 'MULTILINGUAL',
        icon: '🌏',
        title: 'Zero language barrier',
        description: 'Point at any sign, menu, or notice for an instant translation. Supports Japanese, English, and Chinese (Simplified & Traditional).',
        cta: 'MORE DETAIL',
      },
    ],
  },
  featureDetail: {
    items: [
      {
        category: 'CAMERA',
        tag: 'Vision AI',
        title: 'Point. Discover. Understand.',
        description:
          'Your camera becomes a window to knowledge. AI recognizes buildings, landmarks, and signs in real time — combining live video with your GPS location to deliver accurate, contextual explanations. Powered by Gemini 3.0 Flash.',
        points: [
          'Real-time video analysis',
          'GPS-aware context',
          'Multilingual support (JP/EN/ZH)',
          'Powered by Gemini 3.0 Flash',
        ],
        image: '/images/feature_vision.png',
      },
      {
        category: 'AUDIO',
        tag: 'Audio Guide',
        title: 'Explore Hands-Free',
        description:
          "AI narrates everything in natural speech. Keep your phone in your pocket and let your ears guide you — so your eyes can stay on the scenery. Adjustable speed and background playback supported.",
        points: [
          'Natural voice synthesis',
          'Hands-free exploration',
          'Adjustable speed',
          'Background playback',
        ],
        image: '/images/feature_voice.png',
      },
      {
        category: 'CHAT',
        tag: 'AI Chat',
        title: 'Ask Anything, Anytime',
        description:
          '"When was this built?" "What\'s good to eat nearby?" — The AI remembers your conversation and gives you answers that no guidebook can. Follow-up questions fully supported.',
        points: [
          'Context-aware conversation',
          'Follow-up questions supported',
          'Culture, food, history & more',
          'Partial offline support',
        ],
        image: '/images/feature_chat.png',
      },
    ],
  },
  howItWorks: {
    sectionLabel: 'HOW IT WORKS',
    title: 'Remarkably easy to use',
    subtitle: 'Open the app, point your camera — the AI handles everything else.',
    steps: [
      {
        number: '01',
        icon: '📍',
        title: 'Point Your Camera',
        description:
          'Open the app and aim at any building, landmark, or sign. Your GPS location is captured automatically.',
      },
      {
        number: '02',
        icon: '⚡',
        title: 'AI Analyzes Instantly',
        description:
          'Gemini AI combines your camera feed with location data and generates a detailed explanation in seconds.',
      },
      {
        number: '03',
        icon: '🎙️',
        title: 'Hear It & Dig Deeper',
        description:
          'Listen to the audio narration — then ask follow-up questions in chat whenever curiosity strikes.',
      },
    ],
  },
  guideShowcase: {
    sectionLabel: 'AI MODES',
    title: 'Three AI modes, one perfect guide.',
    subtitle: 'Switch modes to match your travel style.',
    cards: [
      {
        tag: 'Local Guide',
        title: 'Local Guide Mode',
        description:
          'Friendly, concise explanations of sights, food, and transport. Perfect for first-time visitors.',
        image: '/images/feature_vision.png',
      },
      {
        tag: 'History Buff',
        title: 'History Buff Mode',
        description:
          'Deep dives into architecture, historical significance, and cultural context. For those who love the story behind the stone.',
        image: '/images/about_bg.png',
      },
      {
        tag: 'Translator',
        title: 'Translator Mode',
        description:
          'Point at any sign, menu, or notice and get an instant translation. Zero language barrier.',
        image: '/images/feature_chat.png',
      },
      {
        tag: 'AI Chat',
        title: 'Interactive Chat',
        description:
          'Your always-on travel companion. Ask anything — the AI understands context and replies with precision.',
        image: '/images/feature_voice.png',
      },
    ],
  },
  pricing: {
    sectionLabel: 'PRICING',
    title: 'Simple, transparent pricing.',
    subtitle: 'Choose from 1-day, 3-day, or 5-day plans — for solo travelers or the whole family.',
    tiers: [
      {
        label: 'Individual',
        icon: '👤',
        note: 'Per person',
        plans: [
          {
            duration: '1-Day Plan',
            price: '¥500',
            perUnit: '¥500 / day',
          },
          {
            duration: '3-Day Plan',
            price: '¥1,200',
            perUnit: '¥400 / day',
            badge: 'Best Value',
          },
          {
            duration: '5-Day Plan',
            price: '¥1,800',
            perUnit: '¥360 / day',
          },
        ],
      },
      {
        label: 'Family',
        icon: '👨‍👩‍👧‍👦',
        note: 'Up to 5 people',
        plans: [
          {
            duration: '1-Day Plan',
            price: '¥1,200',
            perUnit: '¥240 / person (5 people)',
          },
          {
            duration: '3-Day Plan',
            price: '¥2,800',
            perUnit: '¥560 / person (5 people)',
            badge: 'Best Value',
          },
          {
            duration: '5-Day Plan',
            price: '¥4,200',
            perUnit: '¥840 / person (5 people)',
          },
        ],
      },
    ],
  },
  appDownload: {
    sectionLabel: 'GET STARTED',
    title: 'Go deeper into every destination.',
    subtitle:
      'Tour Guide for ALL is an AI guide for every traveler. No install needed — runs right in your browser.',
    cta: 'Try the App Now →',
    note: 'Works on iOS & Android browsers  •  No install required',
  },
  footer: {
    description:
      'An AI-powered smart guide that unlocks the world through your camera — for every traveler.',
    productTitle: 'Product',
    productLinks: [
      { label: 'Features', href: '#features' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'AI Modes', href: '#showcase' },
      { label: 'Try the App', href: '', useAppUrl: true },
    ],
    legalTitle: 'Legal',
    legalLinks: [
      { label: 'Specified Commercial Transaction Act', href: '/legal/tokusho', internal: true },
      { label: 'Privacy Policy', href: '/legal/privacy', internal: true },
      { label: 'Terms of Service', href: '/legal/terms', internal: true },
      { label: 'Refund Policy', href: '/legal/refund', internal: true },
    ],
    techTitle: 'Technology',
    techItems: [
      'Gemini 3.0 Flash (Google)',
      'Google Maps Platform',
      'React + Vite',
      'Web Speech API',
    ],
    copyright: '© 2025 Tour Guide for ALL. All rights reserved.',
    cookieSettings: 'Cookie Settings',
  },
};

export const translations: Record<Language, TranslationType> = { jp, en };

// ===== SERVICE DETAIL PAGES =====

export interface ServiceFeature {
  icon: string;
  title: string;
  desc: string;
}

export interface ServiceStep {
  num: string;
  icon: string;
  title: string;
  desc: string;
}

export interface ServicePageT {
  id: string;
  tag: string;
  icon: string;
  heroTitle: string;
  heroDesc: string;
  heroImage: string;
  aboutLabel: string;
  aboutTitle: string;
  aboutBody: string;
  featuresLabel: string;
  featuresTitle: string;
  features: ServiceFeature[];
  stepsLabel: string;
  stepsTitle: string;
  steps: ServiceStep[];
  ctaTitle: string;
  ctaDesc: string;
  ctaBtn: string;
  backLabel: string;
}

const servicePages_jp: Record<string, ServicePageT> = {
  vision: {
    id: 'vision',
    tag: 'VISION AI',
    icon: '📷',
    heroTitle: 'カメラをかざすだけで、\n世界が語り出す。',
    heroDesc: 'Gemini AIがリアルタイムで映像を解析。建物・史跡・看板・アート——目の前のあらゆるものを、深く、正確に解説します。',
    heroImage: '/images/feature_vision.png',
    aboutLabel: 'ABOUT THIS FEATURE',
    aboutTitle: 'スマートフォンのカメラが、あなたのガイドになる。',
    aboutBody: '従来のガイドブックや音声ガイドとは違い、Tour Guide for ALLのVision AI機能は「今、目の前にあるもの」を瞬時に認識します。GPS位置情報と組み合わせることで、場所の文脈に沿った正確な解説を提供。世界遺産から路地裏の看板まで、あらゆるシーンで旅の発見をサポートします。',
    featuresLabel: 'KEY CAPABILITIES',
    featuresTitle: '3つの認識能力',
    features: [
      { icon: '🏛️', title: '建物・史跡の認識', desc: '建築様式、建設年代、歴史的背景を自動識別。観光地から街角の建物まで対応します。' },
      { icon: '📍', title: 'GPS連動解説', desc: '現在地と映像を組み合わせて解析。「今いる場所の文脈」に沿った解説を提供します。' },
      { icon: '🔤', title: '看板・文字の認識', desc: '日本語・英語・中国語など多言語の看板をリアルタイムに認識し、解説・翻訳します。' },
    ],
    stepsLabel: 'HOW TO USE',
    stepsTitle: 'カンタン3ステップ',
    steps: [
      { num: '01', icon: '📱', title: 'アプリを開く', desc: 'ブラウザでTour Guide for ALLにアクセス。インストール不要で、すぐに使えます。' },
      { num: '02', icon: '📷', title: 'カメラを向ける', desc: '気になる建物・景色・看板にカメラを向けます。AIが自動で映像を解析開始。' },
      { num: '03', icon: '✨', title: 'AIが解説する', desc: '数秒で詳細な解説が表示されます。音声読み上げでハンズフリーにも対応。' },
    ],
    ctaTitle: 'Vision AIを今すぐ体験する',
    ctaDesc: 'インストール不要。スマートフォンのブラウザからすぐに使えます。',
    ctaBtn: 'アプリを試す（無料）',
    backLabel: 'TOPに戻る',
  },
  audio: {
    id: 'audio',
    tag: 'AUDIO GUIDE',
    icon: '🎧',
    heroTitle: '耳で旅する、\nハンズフリーな旅へ。',
    heroDesc: 'AIが生成した解説を、自然な日本語音声で読み上げ。スマートフォンをポケットに入れたまま、歩きながら旅を楽しめます。',
    heroImage: '/images/feature_voice.png',
    aboutLabel: 'ABOUT THIS FEATURE',
    aboutTitle: '手を使わず、目を使わず、耳だけで旅できる。',
    aboutBody: 'アクセシビリティを重視したAudio Guide機能は、視覚に頼らない旅体験を実現します。AIが生成した解説テキストを自然な音声合成で読み上げ、速度調整やバックグラウンド再生にも対応。美術館の展示物から路地裏の発見まで、すべてを耳で楽しめます。',
    featuresLabel: 'KEY CAPABILITIES',
    featuresTitle: '3つの音声機能',
    features: [
      { icon: '🗣️', title: '自然な音声合成', desc: 'Web Speech APIを活用した自然な日本語・英語音声。機械的な読み上げではなく、流暢な音声で解説します。' },
      { icon: '⚡', title: 'バックグラウンド再生', desc: '画面を閉じても音声が続きます。地図アプリと並行して使うことも可能。' },
      { icon: '🎚️', title: '速度・音量調整', desc: 'ゆっくり聴きたいときも、サッと確認したいときも、再生速度を自由に調整できます。' },
    ],
    stepsLabel: 'HOW TO USE',
    stepsTitle: 'カンタン3ステップ',
    steps: [
      { num: '01', icon: '📷', title: 'カメラで解析する', desc: '気になるスポットにカメラを向けてAI解析を実行。テキスト解説が生成されます。' },
      { num: '02', icon: '🎧', title: '音声ボタンをタップ', desc: '解説画面の再生ボタンを押すと、即座に音声読み上げが開始します。' },
      { num: '03', icon: '🚶', title: '歩きながら聴く', desc: 'スマートフォンをポケットに入れたまま、景色を楽しみながら解説を聴けます。' },
    ],
    ctaTitle: 'Audio Guideを今すぐ体験する',
    ctaDesc: 'インストール不要。スマートフォンのブラウザからすぐに使えます。',
    ctaBtn: 'アプリを試す（無料）',
    backLabel: 'TOPに戻る',
  },
  chat: {
    id: 'chat',
    tag: 'AI CHAT',
    icon: '💬',
    heroTitle: '気になったことを、\n何でも聞ける。',
    heroDesc: '会話の流れを理解するAIが、ガイドブックには載っていない答えをリアルタイムで返します。旅の疑問に、終わりはない。',
    heroImage: '/images/feature_chat.png',
    aboutLabel: 'ABOUT THIS FEATURE',
    aboutTitle: '旅のすべての疑問に答える、対話型AI。',
    aboutBody: '「この建物はいつ建てられた？」「近くでランチを食べるならどこがいい？」「この祭りはどんな意味があるの？」——旅には答えを求める好奇心があふれています。AI Chat機能は、そのすべてに答えます。会話の文脈を記憶するので、追加質問にもスムーズに対応。まるで知識豊富な友人がそばにいるような体験を提供します。',
    featuresLabel: 'KEY CAPABILITIES',
    featuresTitle: '3つのチャット機能',
    features: [
      { icon: '🧠', title: 'コンテキスト記憶', desc: '会話の流れを覚えているので、「それ」「あそこ」のような曖昧な表現でも正確に理解します。' },
      { icon: '🌐', title: '幅広い知識', desc: '観光・グルメ・文化・歴史・交通・天気まで。旅に関するあらゆるジャンルに対応します。' },
      { icon: '📷', title: 'ビジョンと連携', desc: 'カメラで撮影した映像に関してチャットで追加質問ができます。解説の深掘りが可能。' },
    ],
    stepsLabel: 'HOW TO USE',
    stepsTitle: 'カンタン3ステップ',
    steps: [
      { num: '01', icon: '✍️', title: '質問を入力する', desc: 'チャット画面に気になることを自由に入力。日本語・英語どちらでもOK。' },
      { num: '02', icon: '⚡', title: 'AIが瞬時に回答', desc: '数秒でAIが回答を生成。長文の解説から短い確認回答まで、質問に合わせた答えが返ってきます。' },
      { num: '03', icon: '🔁', title: '追加質問で深掘り', desc: '「もっと詳しく」「他にはある？」と追加質問すれば、会話を続けながら理解を深められます。' },
    ],
    ctaTitle: 'AI Chatを今すぐ体験する',
    ctaDesc: 'インストール不要。スマートフォンのブラウザからすぐに使えます。',
    ctaBtn: 'アプリを試す（無料）',
    backLabel: 'TOPに戻る',
  },
  multilingual: {
    id: 'multilingual',
    tag: 'MULTILINGUAL',
    icon: '🌏',
    heroTitle: '言語の壁を、\nゼロにする。',
    heroDesc: '看板・メニュー・掲示物をカメラで映すだけで即時翻訳。日本語・英語・中国語に対応し、言葉の壁なく旅できます。',
    heroImage: '/images/about_bg.png',
    aboutLabel: 'ABOUT THIS FEATURE',
    aboutTitle: '読めない文字も、分からない言葉も、もう問題ない。',
    aboutBody: '訪日外国人にとって最大の壁のひとつが「言語」です。Tour Guide for ALLの多言語機能は、カメラをかざすだけで日本語の看板・メニュー・掲示物を即座に翻訳。逆に、日本語話者が海外旅行先で英語・中国語の文字に困ったときにも役立ちます。AIの解説機能と組み合わせれば、訳すだけでなく「なぜそう書いてあるのか」まで理解できます。',
    featuresLabel: 'KEY CAPABILITIES',
    featuresTitle: '3つの多言語機能',
    features: [
      { icon: '📸', title: 'カメラ翻訳', desc: '看板・メニュー・案内板にカメラを向けるだけで、文字を認識して即座に翻訳します。' },
      { icon: '🗺️', title: '3言語対応', desc: '日本語・英語・中国語（簡体・繁体）に完全対応。訪日旅行者にも海外旅行者にも使えます。' },
      { icon: '🔍', title: '翻訳＋解説', desc: '翻訳するだけでなく、「その言葉が持つ文化的背景」まで解説します。理解が深まります。' },
    ],
    stepsLabel: 'HOW TO USE',
    stepsTitle: 'カンタン3ステップ',
    steps: [
      { num: '01', icon: '📷', title: 'カメラを翻訳したい文字に向ける', desc: '看板・メニュー・掲示物にカメラを向けます。AIが文字を自動検出します。' },
      { num: '02', icon: '⚡', title: '即座に翻訳される', desc: '数秒で翻訳テキストが表示されます。複数言語が混在していても対応可能。' },
      { num: '03', icon: '💬', title: 'チャットで深掘りする', desc: '翻訳結果についてさらに詳しく知りたい場合は、チャットで追加質問できます。' },
    ],
    ctaTitle: '多言語機能を今すぐ体験する',
    ctaDesc: 'インストール不要。スマートフォンのブラウザからすぐに使えます。',
    ctaBtn: 'アプリを試す（無料）',
    backLabel: 'TOPに戻る',
  },
};

const servicePages_en: Record<string, ServicePageT> = {
  vision: {
    id: 'vision',
    tag: 'VISION AI',
    icon: '📷',
    heroTitle: 'Point your camera.\nThe world speaks back.',
    heroDesc: 'Gemini AI analyzes your camera feed in real time — buildings, landmarks, signs, art. Everything in front of you, explained deeply and accurately.',
    heroImage: '/images/feature_vision.png',
    aboutLabel: 'ABOUT THIS FEATURE',
    aboutTitle: 'Your smartphone camera becomes your personal guide.',
    aboutBody: 'Unlike traditional guidebooks or audio tours, the Vision AI feature recognizes what\'s in front of you right now. Combined with GPS location data, it delivers accurate, context-aware explanations — from World Heritage sites to neighborhood street signs. Every moment becomes a discovery.',
    featuresLabel: 'KEY CAPABILITIES',
    featuresTitle: 'Three recognition abilities',
    features: [
      { icon: '🏛️', title: 'Buildings & Landmarks', desc: 'Automatically identifies architectural styles, construction eras, and historical context — tourist spots to hidden corners alike.' },
      { icon: '📍', title: 'GPS-Aware Context', desc: 'Combines live imagery with your current location to deliver explanations that fit exactly where you are.' },
      { icon: '🔤', title: 'Signs & Text Recognition', desc: 'Recognizes Japanese, English, Chinese, and more — translating and explaining signs in real time.' },
    ],
    stepsLabel: 'HOW TO USE',
    stepsTitle: '3 simple steps',
    steps: [
      { num: '01', icon: '📱', title: 'Open the App', desc: 'Access Tour Guide for ALL in your browser — no install needed. Works on iOS and Android.' },
      { num: '02', icon: '📷', title: 'Point Your Camera', desc: 'Aim at any building, scenery, or sign. AI automatically begins analyzing the image.' },
      { num: '03', icon: '✨', title: 'AI Explains', desc: 'A detailed explanation appears in seconds. Audio readout available for hands-free use.' },
    ],
    ctaTitle: 'Try Vision AI now',
    ctaDesc: 'No install needed. Works right in your smartphone browser.',
    ctaBtn: 'Try the App (Free)',
    backLabel: 'Back to Top',
  },
  audio: {
    id: 'audio',
    tag: 'AUDIO GUIDE',
    icon: '🎧',
    heroTitle: 'Travel with your ears.\nHands completely free.',
    heroDesc: 'AI-generated explanations read aloud in natural speech. Keep your phone in your pocket and let your ears guide you through every destination.',
    heroImage: '/images/feature_voice.png',
    aboutLabel: 'ABOUT THIS FEATURE',
    aboutTitle: 'Explore without ever looking at your screen.',
    aboutBody: 'The Audio Guide feature prioritizes accessibility and immersion. AI-generated explanations are spoken aloud in natural-sounding voice synthesis, with adjustable speed and background playback support. From museum galleries to street markets — experience everything through your ears, eyes fixed on the scenery.',
    featuresLabel: 'KEY CAPABILITIES',
    featuresTitle: 'Three audio capabilities',
    features: [
      { icon: '🗣️', title: 'Natural Voice Synthesis', desc: 'Powered by Web Speech API, delivering fluent Japanese and English narration — not robotic, but natural and clear.' },
      { icon: '⚡', title: 'Background Playback', desc: 'Audio continues even when the screen is off. Use maps and other apps simultaneously without interruption.' },
      { icon: '🎚️', title: 'Speed & Volume Control', desc: 'Listen at your own pace — slow down for detail, speed up for a quick summary. Full control in your hands.' },
    ],
    stepsLabel: 'HOW TO USE',
    stepsTitle: '3 simple steps',
    steps: [
      { num: '01', icon: '📷', title: 'Scan with Camera', desc: 'Point at a spot of interest and trigger AI analysis. A text explanation is generated.' },
      { num: '02', icon: '🎧', title: 'Tap Play', desc: 'Hit the play button on the explanation screen and audio narration starts instantly.' },
      { num: '03', icon: '🚶', title: 'Walk & Listen', desc: 'Pocket your phone and enjoy the scenery while listening to the full explanation.' },
    ],
    ctaTitle: 'Try Audio Guide now',
    ctaDesc: 'No install needed. Works right in your smartphone browser.',
    ctaBtn: 'Try the App (Free)',
    backLabel: 'Back to Top',
  },
  chat: {
    id: 'chat',
    tag: 'AI CHAT',
    icon: '💬',
    heroTitle: 'Ask anything.\nGet real answers.',
    heroDesc: 'A context-aware AI that remembers your conversation and answers what no guidebook can. Your curiosity has no limits — neither does the AI.',
    heroImage: '/images/feature_chat.png',
    aboutLabel: 'ABOUT THIS FEATURE',
    aboutTitle: 'An AI companion that answers every question on your journey.',
    aboutBody: '"When was this built?" "What\'s good to eat nearby?" "What does this festival celebrate?" Travel is full of questions begging for answers. The AI Chat feature answers all of them — remembering your conversation context so follow-up questions flow naturally. Like having a knowledgeable friend beside you everywhere you go.',
    featuresLabel: 'KEY CAPABILITIES',
    featuresTitle: 'Three chat capabilities',
    features: [
      { icon: '🧠', title: 'Context Memory', desc: 'Remembers your entire conversation, so ambiguous references like "that place" or "the one before" are understood perfectly.' },
      { icon: '🌐', title: 'Broad Knowledge', desc: 'Tourism, food, culture, history, transport, weather — any travel topic answered with precision.' },
      { icon: '📷', title: 'Vision Integration', desc: 'Ask follow-up questions about anything your camera captured. Dig deeper into any explanation.' },
    ],
    stepsLabel: 'HOW TO USE',
    stepsTitle: '3 simple steps',
    steps: [
      { num: '01', icon: '✍️', title: 'Type Your Question', desc: 'Enter anything you\'re curious about in the chat box. Japanese or English — both work perfectly.' },
      { num: '02', icon: '⚡', title: 'AI Responds Instantly', desc: 'Within seconds, the AI delivers a tailored answer — detailed explanations or quick replies, matched to your question.' },
      { num: '03', icon: '🔁', title: 'Follow Up & Dig Deeper', desc: 'Ask "tell me more" or "what else?" — the AI continues the conversation and deepens your understanding.' },
    ],
    ctaTitle: 'Try AI Chat now',
    ctaDesc: 'No install needed. Works right in your smartphone browser.',
    ctaBtn: 'Try the App (Free)',
    backLabel: 'Back to Top',
  },
  multilingual: {
    id: 'multilingual',
    tag: 'MULTILINGUAL',
    icon: '🌏',
    heroTitle: 'Zero language barrier.\nEverywhere you go.',
    heroDesc: 'Point at any sign, menu, or notice for instant translation. Japanese, English, Chinese — the language wall disappears.',
    heroImage: '/images/about_bg.png',
    aboutLabel: 'ABOUT THIS FEATURE',
    aboutTitle: 'Unreadable text? Unknown language? No problem.',
    aboutBody: 'Language is one of the biggest barriers for travelers. The multilingual feature instantly translates Japanese signs, menus, and notices — just point your camera. It works in reverse too: Japanese speakers navigating English or Chinese text abroad. Paired with AI explanation, you don\'t just read the translation — you understand why it\'s written that way.',
    featuresLabel: 'KEY CAPABILITIES',
    featuresTitle: 'Three language capabilities',
    features: [
      { icon: '📸', title: 'Camera Translation', desc: 'Point at any sign, menu, or notice — text is recognized and translated on the spot.' },
      { icon: '🗺️', title: '3-Language Support', desc: 'Full support for Japanese, English, and Chinese (Simplified & Traditional). Perfect for inbound and outbound travel.' },
      { icon: '🔍', title: 'Translation + Context', desc: 'Not just translation — the AI explains the cultural background behind the words. Deeper understanding, instantly.' },
    ],
    stepsLabel: 'HOW TO USE',
    stepsTitle: '3 simple steps',
    steps: [
      { num: '01', icon: '📷', title: 'Point at Text', desc: 'Aim your camera at any sign, menu, or written notice. AI detects and reads the text automatically.' },
      { num: '02', icon: '⚡', title: 'Instant Translation', desc: 'Translation appears within seconds. Works even with mixed-language text.' },
      { num: '03', icon: '💬', title: 'Ask for More Context', desc: 'Curious about the meaning behind the words? Ask the AI chat for a deeper cultural explanation.' },
    ],
    ctaTitle: 'Try Multilingual now',
    ctaDesc: 'No install needed. Works right in your smartphone browser.',
    ctaBtn: 'Try the App (Free)',
    backLabel: 'Back to Top',
  },
};

export const servicePages: Record<Language, Record<string, ServicePageT>> = {
  jp: servicePages_jp,
  en: servicePages_en,
};
