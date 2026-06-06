# ContentAI – AI Content Workspace

AI活用コンテンツ管理ダッシュボードのポートフォリオ作品です。

## 概要

SaaSスタートアップ水準のダークモードUIで構築したコンテンツ管理ワークスペース。
Notion・Linear・Vercelのデザインシステムを参考に、AI補助機能と分析ダッシュボードを統合しています。

## 実装ページ

| ページ | URL | 内容 |
|--------|-----|------|
| Dashboard | `/dashboard` | KPI・パフォーマンスチャート・スケジュール |
| Drafts | `/drafts` | ドラフト管理（作成・編集・削除・AIレビュー） |
| Analytics | `/analytics` | 月別ビュー数・エンゲージメント・上位コンテンツ |
| Calendar | `/calendar` | 投稿スケジュールカレンダー |
| AI Assistant | `/ai-assistant` | AIインサイトと自動化フロー管理 |
| AI Chat | `/ai-chat` | AIとのリアルタイム対話 |
| Templates | `/templates` | コンテンツテンプレートライブラリ |
| Team | `/team` | チームメンバー管理・招待 |
| Settings | `/settings` | プロフィール・通知・外観・API・セキュリティ |

## 技術スタック

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Animation**: Framer Motion
- **Icons**: Lucide React

## 起動方法

```bash
npm install
npm run dev
```

`http://localhost:3000` で確認できます。

## デザインの特徴

- Vercel/Linear水準のプレミアムダークテーマ（`#09090b` ベース）
- Cyan/Emerald/Violetのアクセントカラー体系
- framer-motionによるスムーズなページ遷移・カードアニメーション
- モバイル対応（ハンバーガーメニュー・AIパネルドロワー）
- トースト通知システム（全インタラクションにフィードバック）
