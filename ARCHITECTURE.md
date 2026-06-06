# AI Content Workspace - Architecture & Structure

**Based on**: Skill: content-workspace  
**Status**: Structure Planning (No Implementation)

---

## 1. ページ構成

```
/workspace (ROOT)
├── /                              Dashboard (default)
├── /content
│   ├── /drafts                   Draft list (list view)
│   ├── /[id]/edit                Content editor
│   └── /[id]/analytics           Content performance
├── /analytics
│   ├── /overview                 Analytics summary
│   ├── /content                  Content metrics
│   └── /audience                 Audience insights
├── /calendar                     Calendar (single route, view toggle inside)
│   └── ?view=month|week|day      Month/Week/Day via query param
├── /ai
│   ├── /chat                     AI chat history
│   ├── /suggestions              Saved suggestions
│   └── /templates                AI templates
└── /settings
    ├── /profile                  User profile
    ├── /workspace                Workspace settings
    ├── /integrations             Connected services
    └── /preferences              Preferences
```

> **Note**: `/content/calendar` was removed. Calendar lives at `/calendar` only,
> with `?view=month|week|day` for view switching. This avoids duplicate routes
> for the same feature.

---

## 1.5 Next.js App Router Layout Structure

The 3-column layout must be implemented in a **Route Group layout**, not the root `layout.tsx`.

### File Structure

```
app/
├── layout.tsx                    Root layout (html, body, fonts only)
├── page.tsx                      Redirect to /workspace or landing
│
└── (workspace)/                  Route Group — shares sidebar + AI panel
    ├── layout.tsx                ← 3-column layout lives HERE
    ├── page.tsx                  Dashboard
    ├── content/
    │   ├── drafts/page.tsx
    │   ├── [id]/
    │   │   ├── edit/page.tsx
    │   │   └── analytics/page.tsx
    ├── analytics/
    │   ├── overview/page.tsx
    │   ├── content/page.tsx
    │   └── audience/page.tsx
    ├── calendar/page.tsx
    ├── ai/
    │   ├── chat/page.tsx
    │   ├── suggestions/page.tsx
    │   └── templates/page.tsx
    └── settings/
        ├── profile/page.tsx
        ├── workspace/page.tsx
        ├── integrations/page.tsx
        └── preferences/page.tsx
```

### `app/(workspace)/layout.tsx` — 3-Column Shell

```tsx
// app/(workspace)/layout.tsx
export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex h-screen bg-[#09090b] overflow-hidden">
      {/* Ambient gradient */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-x-0 top-0 h-[400px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(6,182,212,0.06),transparent)]" />
      </div>

      {/* Left sidebar — fixed */}
      <Sidebar />

      {/* Center + Right — flex column */}
      <div className="relative z-10 flex flex-1 flex-col lg:pl-[220px] xl:pr-[320px] overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      {/* Right AI panel — fixed */}
      <AIPanel />
    </div>
  )
}
```

### Why Route Group, not Root Layout

| Placement | Problem |
|-----------|---------|
| `app/layout.tsx` | Sidebar appears on all pages (settings, error, landing) |
| `app/(workspace)/layout.tsx` | Sidebar only for workspace routes — correct |

### `app/layout.tsx` — Root (minimal)

```tsx
// app/layout.tsx — only fonts, html, body
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#09090b] text-zinc-50 antialiased font-sans">
        {children}
      </body>
    </html>
  )
}
```

---

## 2. セクション構成

### Global Layout (All Pages)

```
┌─────────────────────────────────────────────────────────────┐
│ TOP BAR (固定)                                              │
│ [Logo] [Workspace Name] | [Search] [Notify] [User Menu]   │
├──────────┬──────────────────────────────────┬──────────────┤
│ SIDEBAR  │ MAIN CONTENT                     │ AI PANEL     │
│ (220px)  │ (Flex: 1fr, min 600px)          │ (320px)      │
│ (fixed)  │ (scrollable)                     │ (fixed)      │
│          │                                  │              │
│ [NAV]    │ [Content]                        │ [Suggestions]│
│ [ITEMS]  │ [Sections]                       │ [Chat]       │
│          │ [Widgets]                        │              │
│          │                                  │              │
└──────────┴──────────────────────────────────┴──────────────┘
```

### Sidebar (Left, Fixed 220px)

```
┌────────────────────┐
│ [Logo]             │
├────────────────────┤
│ PRIMARY NAV:       │
│ • 📊 Dashboard     │
│ • ✍️  Drafts       │
│ • 📅 Calendar      │
│ • 📈 Analytics     │
│ • 👥 Team          │
│ • ⚙️  Settings     │
├────────────────────┤
│ USER SECTION:      │
│ [Avatar] [Name]    │
│ [Status Indicator] │
└────────────────────┘
```

**Styling** (updated — from Skill sec. 3 revised):
- Active: `relative bg-white/[0.06] text-zinc-50` + `<span className="absolute left-0 h-4 w-0.5 rounded-r bg-cyan-400" />`
- Hover: `bg-white/[0.04] text-zinc-200 transition-colors duration-150`
- Text: `text-sm text-zinc-400`

**Sidebar also includes Upgrade CTA** (above user section):
```
┌────────────────────────────────────┐
│ [Sparkles icon] Content Pro        │
│ "AI writing + unlimited drafts +   │
│  advanced analytics."              │
│ [Upgrade to Pro →]                 │
└────────────────────────────────────┘
```
Styling: `border border-cyan-500/[0.18] bg-gradient-to-b from-cyan-500/[0.09] to-cyan-500/[0.04] rounded-xl p-3.5 mx-3 mb-3`

### Main Content Area (Center, Scrollable)

```
┌────────────────────────────────────┐
│ [Page Title] [Action Buttons]      │
├────────────────────────────────────┤
│ [Breadcrumb / Filter Bar]          │
├────────────────────────────────────┤
│                                    │
│ [Content Sections]                 │
│ - Analytics Cards                  │
│ - Content Grid / List              │
│ - Charts / Widgets                 │
│ - Calendar / Schedule              │
│                                    │
└────────────────────────────────────┘
```

### AI Panel (Right Sidebar, Fixed 320px)

```
┌──────────────────────┐
│ 💡 AI Suggestions    │
├──────────────────────┤
│ [Suggestion Card 1]  │
│ [Suggestion Card 2]  │
│ [Suggestion Card 3]  │
├──────────────────────┤
│ 🤖 Chat              │
├──────────────────────┤
│ [Chat History]       │
│                      │
│ [Input Box]          │
│ "Ask AI anything..." │
└──────────────────────┘
```

**Suggestion Card** (from Skill sec. 6):
- Icon + Title + Description + Action button
- Hover: `bg-slate-800/60 shadow-lg shadow-cyan-500/10`

---

## 3. コンポーネント一覧

### Atomic (基本)

| Component | Variants | Purpose |
|-----------|----------|---------|
| Button | primary, secondary, danger, disabled, ghost | User actions |
| Badge | status, tag, metric, dot | Status indicators |
| Input | text, search, email, date, textarea | User input |
| Icon | 16px, 24px, 32px | Visual indicators |
| Avatar | xs, sm, md, lg, group | User representation |
| Card | base, elevated, subtle, interactive | Content containers |
| Divider | horizontal, vertical | Visual separation |
| Toggle | on/off, tri-state | Boolean selection |
| Spinner | sm, md, lg | Loading states |
| Tooltip | top, bottom, left, right | Hints & help |

### Molecules (組合せ)

```
□ SearchBox
  - Icon + Input + Clear button + Dropdown (recent)

□ FilterChip
  - Text + Dismiss icon (dismissible tag)

□ NavItem
  - Icon + Label + Active indicator (left border)

□ StatBadge
  - Value + Label + Trend (↑↓ with color)

□ StatusPill
  - Icon + Status text + Optional action

□ UserCard
  - Avatar + Name + Role + Status

□ DatePicker
  - Calendar popup + Input field (range or single)

□ PeriodToggle
  - Button group (7d, 30d, 90d)

□ EmptyState
  - Icon + Headline + Description + CTA

□ ContentSnippet
  - Title + Preview text + Metadata (author, date)
```

### Organisms (複合)

```
□ Header/TopBar
  ├─ Logo + Workspace selector
  ├─ Search bar (global)
  ├─ Notifications dropdown
  └─ User profile dropdown

□ Sidebar
  ├─ Logo + workspace switcher
  ├─ Nav items (grouped: Overview, Content, AI, Settings)
  ├─ [Upgrade CTA] — gradient card above user section
  └─ User section (avatar + name + plan)

□ AnalyticsSummary
  ├─ 4 KPI cards in grid
  ├─ Period selector (top-right)
  └─ Refresh button

□ ContentCard
  ├─ Header (title + status badge)
  ├─ Preview / Snippet area
  ├─ Footer (metadata + timestamps)
  └─ Hover actions (Edit, Delete, Share)

□ ContentGrid
  ├─ Responsive grid (4 → 2 → 1 col)
  ├─ Cards or list view toggle
  ├─ Infinite scroll or pagination
  └─ Filter/sort options

□ DraftList
  ├─ Filterable list view
  ├─ Bulk actions (select all)
  ├─ Sort options
  └─ Status grouping

□ Calendar
  ├─ Month/Week/Day toggle
  ├─ Navigation arrows
  ├─ Events as color-coded pills
  └─ Click to create event

□ PerformanceChart
  ├─ Line or bar chart
  ├─ Interactive tooltips
  ├─ Legend
  └─ Export button

□ AIAssistantPanel
  ├─ Suggestion cards
  ├─ Chat message history
  └─ Input field + Send button

□ RichTextEditor
  ├─ Toolbar (bold, italic, headings, etc.)
  ├─ Content area
  ├─ Sidebar (AI suggestions inline)
  └─ Publish/Save controls

□ Modal/Dialog
  ├─ Header + Body + Footer
  ├─ Actions (Confirm, Cancel)
  └─ Used for: Create, Edit, Delete

□ FloatingActionButton (FAB)
  ├─ Primary action (Create New)
  ├─ Fixed bottom-right
  └─ Tooltip on hover
```

---

## 4. 情報設計

### Scanability Hierarchy

```
Level 1 (Glanceable)
├─ Status badges (color-coded)
├─ KPI values (large, bold)
└─ Dates (compact)

Level 2 (Readable)
├─ Content titles (h4: 1.25rem)
├─ Snippets/descriptions (body: 1rem)
└─ Action buttons

Level 3 (Detailed)
├─ Full content (on click)
├─ Comments/revisions
└─ Full analytics
```

### Card Information Pattern

```
┌─────────────────────────────────┐
│ [Status Badge] [Title]    [•••] │  ← Level 1: Status + Title + Actions
├─────────────────────────────────┤
│ [Snippet: "This is a preview"]  │  ← Level 2: Context
├─────────────────────────────────┤
│ 👤 Author | 📅 May 28 | 📊 234  │  ← Level 3: Metadata (compact)
└─────────────────────────────────┘
```

### Dashboard Information Layers

```
Layer 1 (Above fold):
  - Main KPI cards (4 values)
  - Primary call-to-action
  - Recent items (first 4-6)

Layer 2 (Main content):
  - Full content grid (8-12 items)
  - Performance chart
  - Calendar preview

Layer 3 (Below fold):
  - Secondary analytics
  - Team activity
  - Recommendations
```

### Navigation Depth

```
Workspace → Dashboard (1 click)
Workspace → Content → Drafts → Draft Editor (3 clicks)
Workspace → Analytics → Overview (2 clicks)
Workspace → Calendar → Month View (2 clicks)
```

**Rule**: Max 3 clicks to any major feature (from Skill sec. 9)

---

## 5. ダッシュボード構成

### Default Dashboard (Home)

#### Section 1: Analytics Summary (Above fold)

```
┌────────────────────────────────────────────────┐
│ 📊 Analytics Summary       [Last 30 days ▼]   │
├────────────────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│ │ Views    │ │ Engagement│ │ Shares   │ ...   │
│ │ 12.5K    │ │ 234      │ │ 45       │        │
│ │ ↑ 8%     │ │ ↓ 2%     │ │ ↑ 12%    │        │
│ └──────────┘ └──────────┘ └──────────┘        │
└────────────────────────────────────────────────┘
```

**Styling** (from Skill sec. 7):
- Cards: `bg-slate-900/50 border border-slate-700/40 rounded-lg p-6`
- Value: `text-2xl font-bold text-slate-100`
- Trend: `text-green-400` (up) or `text-red-400` (down)

#### Section 2: Quick Actions

```
┌────────────────────────────────────────────────┐
│ [+ Create Content] [📤 Upload] [📋 Template]  │
└────────────────────────────────────────────────┘
```

#### Section 3: Recent Drafts (Main Content)

```
┌────────────────────────────────────────────────┐
│ Recent Drafts            [View All →]          │
├────────────────────────────────────────────────┤
│ ┌──────────────┐ ┌──────────────┐             │
│ │ ✏️ Draft 1   │ │ ✏️ Draft 2   │ ...         │
│ │ [Status]     │ │ [Status]     │             │
│ │ "Preview..." │ │ "Preview..." │             │
│ │ 2h ago       │ │ 5m ago       │             │
│ └──────────────┘ └──────────────┘             │
│                                                │
│ ┌──────────────┐ ┌──────────────┐             │
│ │ ✏️ Draft 3   │ │ ✏️ Draft 4   │             │
│ └──────────────┘ └──────────────┘             │
└────────────────────────────────────────────────┘
```

**Grid**: 4 columns (desktop) → 2 columns (tablet) → 1 column (mobile)

#### Section 4: Upcoming Schedule (Compact)

```
┌────────────────────────────────────────────────┐
│ 📅 Upcoming                                    │
├────────────────────────────────────────────────┤
│ May 30  10:00 AM  │ "New Product Announcement"│
│ June 2  2:00 PM   │ "Weekly Newsletter #42"   │
│ June 5  9:00 AM   │ "Case Study: AI Benefits"│
│                                                │
│ [View Full Calendar →]                         │
└────────────────────────────────────────────────┘
```

#### Section 5: Performance Trends (Chart)

```
┌────────────────────────────────────────────────┐
│ Last 30 Days Performance   [Period: 30d ▼]    │
├────────────────────────────────────────────────┤
│                                                │
│    Views  ╱╲    ╱╲     ╱╲                     │
│         ╱  ╲  ╱  ╲   ╱  ╲                     │
│       ╱    ╲╱    ╲ ╱    ╲                     │
│     ╱        └─                              │
│   ─ May    Jun    Jul                        │
│                                                │
│ [Legend] Views [━] Engagement [━] Shares [━] │
└────────────────────────────────────────────────┘
```

### Dashboard Customization

```
✓ Widget add/remove (Settings menu)
✓ Widget reorder (Drag & drop)
✓ Layout toggle (Grid / List)
✓ Period filter (7d, 30d, 90d, custom)
✓ Save custom layouts (Pro feature)
```

---

## 6. AI機能配置

### Right Sidebar - AI Assistant Panel

```
┌──────────────────────────┐
│ 💡 AI Suggestions        │
├──────────────────────────┤
│ ┌────────────────────┐   │
│ │ 💬 Writing Tips    │   │
│ │ "Keep paragraphs   │   │
│ │  short for mobile" │   │
│ │ [Learn More]       │   │
│ └────────────────────┘   │
│                          │
│ ┌────────────────────┐   │
│ │ 📊 SEO Suggestion  │   │
│ │ "Add internal      │   │
│ │  links to boost    │   │
│ │  ranking"          │   │
│ │ [Apply] [Ignore]   │   │
│ └────────────────────┘   │
│                          │
│ ┌────────────────────┐   │
│ │ 👥 Engagement Idea │   │
│ │ "Add CTA in        │   │
│ │  conclusion"       │   │
│ │ [Apply]            │   │
│ └────────────────────┘   │
├──────────────────────────┤
│ 🤖 AI Chat               │
├──────────────────────────┤
│ [Previous messages...]   │
│ Assistant: "Hi! How can  │
│  I help improve this?"   │
│                          │
│ User: "Make it longer"   │
├──────────────────────────┤
│ [Input field]            │
│ "Ask AI anything..."     │
│ [→ Send]                 │
└──────────────────────────┘
```

### AI Integration Points

#### 1. Editor Page (Main Content)

```
[Rich Text Editor]
├─ Title input
├─ Content area
│   └─ Right-click → "✨ Enhance" contextual menu
├─ Character count with AI readability score
├─ AI toolbar (top-right)
│   ├─ [✨ Improve tone]
│   ├─ [🔗 Suggest links]
│   └─ [📝 Expand section]
└─ Publish controls
```

#### 2. Draft List (Sidebar Integration)

```
[Draft Card]
├─ Title + Status
├─ Hover actions:
│   ├─ 👁️ Preview
│   ├─ ✏️ Edit
│   ├─ ✨ AI Improve (one-click enhancement)
│   └─ 🗑️ Delete
└─ Metadata
```

#### 3. Schedule Calendar

```
[Calendar View]
├─ Best publish time suggestion
│   "📌 Best time: Tuesday 10 AM"
├─ AI hashtag suggestions
│   "#content #AI #marketing"
└─ Title optimization
   "Suggested: [Original] → [AI-optimized]"
```

#### 4. Analytics Dashboard

```
[Performance Insights]
├─ AI Analysis:
│   "Your top content covers: [Topics]"
├─ Recommendations:
│   "You should create more posts about: [Topics]"
└─ Format suggestions:
   "Videos get 45% more engagement than articles"
```

### AI Suggestion Card Pattern (from Skill sec. 6)

```
┌────────────────────────────┐
│ [Icon] [Title]      [•••]  │  ← Header
├────────────────────────────┤
│ Brief description text...  │  ← Body
│                            │
│ [Optional: Details]        │
├────────────────────────────┤
│ [Action Button] [Dismiss]  │  ← Footer
└────────────────────────────┘

Styling:
- Border: border border-slate-700/30
- Hover: bg-slate-800/60 shadow-lg shadow-cyan-500/10
- Button: bg-cyan-600 hover:bg-cyan-500
```

---

## 7. SaaS向け改善点

### 1. Information Density

```
✓ Keep high density (from Skill sec. 1)
✓ Add: View toggle (Compact ↔ Detailed)

Compact Mode:
  - Grid 4 columns instead of 3
  - Remove preview snippets
  - Show only status + title + date

Detailed Mode:
  - Grid 2-3 columns
  - Full preview snippets
  - Rich metadata
```

### 2. Team & Collaboration

```
✓ Team members list (Sidebar bottom)
✓ Draft sharing modal:
  [Share Button] → [Email input] → [Role selector]
  Roles: Viewer, Editor, Admin

✓ Inline comments:
  [Card] → [💬 Comments] → Thread view

✓ Activity stream (Right sidebar secondary section):
  - "Sarah published 'New Post' 2h ago"
  - "John commented on your draft 5m ago"
  - "Team approved 'Marketing Plan' 1h ago"
```

### 3. Pricing Tiers & Features

```
FREE Plan:
  ✓ 5 drafts max
  ✓ Basic analytics (last 7 days)
  ✓ Single user
  ✗ AI suggestions (limited to 5/month)

PRO Plan:
  ✓ Unlimited drafts
  ✓ Advanced analytics (90 days)
  ✓ Team collaboration (3 users)
  ✓ AI suggestions (unlimited)
  ✓ Scheduling

ENTERPRISE Plan:
  ✓ Custom limits
  ✓ Full AI access
  ✓ Unlimited team members
  ✓ White-label option
  ✓ Priority support

UI Signals:
  - "Upgrade to unlock" badges
  - Upgrade prompt at 80% threshold
  - "You've used 45/50 AI suggestions this month"
```

### 4. Integration & Extensibility

```
✓ Integrations page:
  ├─ Connected: Slack, Google Analytics
  ├─ Available: Twitter/X, LinkedIn, Zapier
  └─ Request integration form

✓ API Dashboard:
  ├─ API Keys management
  ├─ Webhook configuration
  ├─ Rate limit monitoring
  └─ Documentation link

✓ Power User Features:
  ├─ Keyboard shortcuts (Cmd+K: search, Cmd+N: new)
  ├─ Saved filters & views
  ├─ Custom workflows
  └─ Bulk operations
```

### 5. Onboarding & Education

```
First Time User Tour:
  1. "Welcome to Content Workspace"
  2. "Click + Create to start your first draft"
  3. "Use AI suggestions to improve content"
  4. "Schedule posts for optimal timing"
  5. "View analytics to understand impact"

✓ Dismissible tooltips (first visit only)
✓ Help sidebar with:
  - Quick tips
  - FAQ links
  - Video tutorials
  - Support contact
```

### 6. Performance & Loading

```
Lazy Loading:
  ✓ Images: Thumbnail → Full on click/hover
  ✓ Draft list: First 12, then infinite scroll
  ✓ Charts: Skeleton → Data (smooth transition)
  ✓ AI suggestions: Load incrementally

Auto-save System:
  ✓ Content saved on every keystroke (debounce 2s)
  ✓ "Saving..." indicator (subtle, bottom-right)
  ✓ Confirmation: "All changes saved ✓"
  ✓ Conflict resolution: Last write wins

Error Handling:
  ✓ Network error: "Unable to save. Retrying..."
  ✓ Session timeout: "Your session expired. Refresh?"
  ✓ Server error: "Something went wrong. Try again."
```

### 7. Security & Privacy

```
Security Features:
  ✓ Two-factor authentication (optional)
  ✓ Session timeout (30min inactivity)
  ✓ Draft encryption at rest
  ✓ Activity audit log (Pro+)

Privacy Controls:
  ✓ Draft visibility toggle (Private / Team / Public)
  ✓ Data export option
  ✓ GDPR compliance ready
  ✓ SSO support (Enterprise)
```

### 8. Dark Mode Optimization

```
✓ Default: Dark mode
✓ Option: Light mode toggle (Settings > Preferences)
✓ System preference detection:
  - Respect OS dark mode setting
  - Allow override in settings

Contrast Levels:
  ✓ All text meets WCAG AA standard
  ✓ Buttons: min 4.5:1 contrast ratio
  ✓ Hover states: Clear and visible
```

### 9. Mobile & PWA

```
Responsive Breakpoints (from Skill sec. 16):

Desktop (>1024px):
  ✓ 3-column layout (sidebar + main + AI panel)
  ✓ Full dashboard widgets

Tablet (640-1024px):
  ✓ Sidebar: Collapse to hamburger
  ✓ AI panel: Collapsible
  ✓ Main content: Expand to full width

Mobile (<640px):
  ✓ Stack vertically
  ✓ Bottom nav: 5 tabs (Home, Drafts, Calendar, AI, Menu)
  ✓ Modals for secondary actions

PWA Features:
  ✓ Installable (Add to Home Screen)
  ✓ Offline drafts (cached)
  ✓ Push notifications (iOS 16.4+)
  ✓ App-like experience
```

### 10. Analytics & Success Metrics

```
Product Analytics:
  ✓ Daily active users (DAU)
  ✓ Feature adoption (AI suggestions, calendar)
  ✓ Upgrade conversion rate
  ✓ Churn rate

User Retention:
  ✓ Week 1: Onboarding completion
  ✓ Week 2-4: Feature depth engagement
  ✓ Month 3: Subscription renewal

Monetization Signals:
  ✓ Usage tier: Light, Medium, Heavy users
  ✓ Feature usage: Which features drive conversion?
  ✓ Upgrade triggers: Best time to suggest upgrade?
```

---

## Summary

**Tech Stack** (from Skill):
- Framework: Next.js 14+
- Styling: Tailwind CSS
- Components: shadcn/ui
- Color Mode: Dark (primary) + Light (optional)
- Icons: Lucide (24px standard)

**Key Numbers**:
- Sidebar: 220px (fixed)
- AI Panel: 320px (fixed)
- Main Content: 1fr (flexible, min 600px)
- Breakpoints: 640px, 1024px
- Max card width: 400px
- Grid cols: 4 (desktop), 2 (tablet), 1 (mobile)

**Responsive**:
- Mobile-first approach
- Touch targets: 44×44px minimum
- Spacing: +25% on mobile
- Fonts: +1-2 sizes smaller on mobile

**Status**: Ready for Phase 2 Implementation
