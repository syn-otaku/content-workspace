export const kpiData = [
  { label: "Total Views", value: "48.2K", change: 12.4, icon: "Eye" },
  { label: "Engagement", value: "3,841", change: -2.1, icon: "Heart" },
  { label: "Published", value: "24", change: 8.0, icon: "FileCheck" },
  { label: "AI Suggestions", value: "137", change: 34.5, icon: "Sparkles" },
]

export const drafts = [
  { id: "1", title: "AI活用で変わる中小企業のDX戦略", status: "draft", updatedAt: "2時間前", words: 2340, snippet: "中小企業がAIを活用することで、コスト削減と業務効率化を同時に実現できます。本記事では..." },
  { id: "2", title: "2026年のSEOトレンド完全ガイド", status: "review", updatedAt: "5分前", words: 4120, snippet: "検索エンジンアルゴリズムの変化に対応するため、今年注目すべきSEO施策を網羅的に解説します..." },
  { id: "3", title: "コンテンツマーケティング ROI測定方法", status: "scheduled", updatedAt: "昨日", words: 1870, snippet: "コンテンツ投資の効果を正確に把握するためのフレームワークとKPI設計について..." },
  { id: "4", title: "ソーシャルメディア戦略2026", status: "published", updatedAt: "3日前", words: 3200, snippet: "各プラットフォームの特性を活かしたコンテンツ配信戦略と、エンゲージメント最大化のポイント..." },
  { id: "5", title: "動画コンテンツ制作入門ガイド", status: "draft", updatedAt: "4時間前", words: 980, snippet: "スマートフォン1台ではじめられる動画制作の基本から、編集テクニックまでを丁寧に解説..." },
  { id: "6", title: "メールマーケティング自動化の実践", status: "review", updatedAt: "1時間前", words: 2650, snippet: "開封率とクリック率を劇的に向上させるメール自動化シナリオの設計と運用方法を..." },
]

export const upcoming = [
  { date: "5/30", time: "10:00", title: "AI活用で変わる中小企業のDX戦略" },
  { date: "6/2",  time: "14:00", title: "週刊ニュースレター #42" },
  { date: "6/5",  time: "09:00", title: "動画コンテンツ制作入門ガイド" },
  { date: "6/10", time: "11:00", title: "2026年下半期コンテンツ計画" },
]

export const performanceData = [
  { month: "12月", views: 28000, engagement: 2100 },
  { month: "1月",  views: 32000, engagement: 2400 },
  { month: "2月",  views: 27000, engagement: 1900 },
  { month: "3月",  views: 38000, engagement: 3100 },
  { month: "4月",  views: 43000, engagement: 3400 },
  { month: "5月",  views: 48200, engagement: 3841 },
]

export const aiSuggestions = [
  {
    icon: "Lightbulb",
    title: "SEO改善提案",
    description: "「AI活用で変わる中小企業」に内部リンクを2〜3本追加するとSEOスコアが向上します。",
    action: "Apply",
  },
  {
    icon: "MessageSquare",
    title: "読みやすさの改善",
    description: "段落を3文以内に抑えると、モバイルでの読了率が平均18%向上します。",
    action: "Learn More",
  },
  {
    icon: "TrendingUp",
    title: "エンゲージメント予測",
    description: "火曜日10時の投稿はあなたのオーディエンスに最も刺さります。次の記事をスケジュールしますか？",
    action: "Schedule",
  },
]

export const statusConfig = {
  draft:     { label: "Draft",     color: "bg-zinc-700 text-zinc-300" },
  review:    { label: "In Review", color: "bg-blue-600/80 text-blue-100" },
  scheduled: { label: "Scheduled", color: "bg-purple-600/80 text-purple-100" },
  published: { label: "Published", color: "bg-emerald-600/80 text-emerald-100" },
} as const
