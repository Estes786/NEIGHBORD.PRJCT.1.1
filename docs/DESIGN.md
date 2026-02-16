# Design Document
## Hyper-Local Neighborhood Agentic Platform

**Project Code Name**: `webapp`  
**Version**: 1.0.0  
**Date**: February 16, 2026  
**Status**: Design Phase

---

## 1. Design Philosophy

### 1.1 Core Principles

#### Principle 1: Mobile-First, Responsive Design
- **Rationale**: Primary users adalah ibu rumah tangga dan warga yang akses via mobile
- **Implementation**: TailwindCSS responsive utilities, touch-optimized interactions
- **Breakpoints**: 
  - Mobile: 320px - 640px
  - Tablet: 641px - 1024px
  - Desktop: 1025px+

#### Principle 2: Conversational Interface
- **Rationale**: AI Agent sebagai "asisten tetangga" yang friendly
- **Implementation**: Chat-first UI, natural language input, minimal forms
- **Tone**: Informal, ramah, menggunakan Bahasa Indonesia sehari-hari

#### Principle 3: Trust & Safety First
- **Rationale**: Privasi adalah concern utama dalam lingkungan tetangga
- **Implementation**: 
  - Verified badges prominent
  - Private by default
  - Clear data usage indicators
  - Safety tips integrated dalam UI

#### Principle 4: Zero Learning Curve
- **Rationale**: User range dari muda hingga tua, varying tech literacy
- **Implementation**:
  - WhatsApp-like familiar interface
  - Minimal navigation levels
  - Contextual onboarding
  - Voice input support

---

## 2. Information Architecture

### 2.1 Site Map

```
Home (Dashboard)
├── Community Feed
│   ├── RT/RW Announcements
│   ├── Neighbor Posts
│   └── Event Calendar
├── Chat
│   ├── Direct Messages
│   ├── Group Chats (RT/RW)
│   └── AI Assistant (Always accessible)
├── Marketplace
│   ├── Browse Services
│   ├── My Bookings
│   └── My Services (for providers)
├── Profile
│   ├── Personal Info
│   ├── Verification Status
│   ├── Transaction History
│   └── Settings
└── Admin Dashboard (RT/RW only)
    ├── Member Management
    ├── Announcements
    ├── Analytics
    └── Revenue Reports
```

### 2.2 User Flow Diagrams

#### User Flow 1: New User Onboarding
```
1. Landing Page
   ↓
2. Sign Up (Email/Phone + OTP)
   ↓
3. Basic Profile Setup (Name, Address, RT/RW)
   ↓
4. Community Join Request (Auto-approve jika alamat match)
   ↓
5. Interactive Tutorial (3 steps)
   - Step 1: "Chat dengan AI Assistant"
   - Step 2: "Lihat pengumuman RT"
   - Step 3: "Cari jasa tukang"
   ↓
6. Home Dashboard (First-time user hints)
```

#### User Flow 2: Booking Service via AI
```
1. User opens Chat dengan AI Assistant
   ↓
2. User: "Cariin tukang AC yang bisa hari ini"
   ↓
3. AI Agent processes (LangGraph workflow):
   - Extract intent: "book service"
   - Extract entity: "tukang AC", "today"
   - Query database for available providers
   ↓
4. AI Response: "Ketemu 3 tukang AC yang available:
   - Pak Budi (rating 4.8, Rp 150k)
   - Mas Andi (rating 4.5, Rp 120k)
   - Bang Yudi (rating 4.9, Rp 180k)"
   [Show Cards dengan CTA "Booking"]
   ↓
5. User clicks "Booking Pak Budi"
   ↓
6. AI: "Mau jam berapa? Pak Budi available jam 14.00 - 17.00"
   [Time Picker Inline]
   ↓
7. User selects: "15.00"
   ↓
8. AI (CrewAI Coordinator Agent):
   - Send booking request ke Pak Budi
   - Create calendar entry
   - Setup reminder 1 jam sebelum
   ↓
9. Confirmation Screen:
   "Booking confirmed! Pak Budi akan datang jam 15.00"
   [Detail Booking] [Chat dengan Pak Budi]
   ↓
10. (Post-transaction) Rating & Review prompt
```

#### User Flow 3: RT/RW Admin Broadcasting
```
1. Admin Dashboard → Announcements
   ↓
2. Click "New Announcement"
   ↓
3. Fill form:
   - Title: "Iuran Sampah Bulan Maret"
   - Message: (Rich text editor)
   - Priority: High/Medium/Low
   - Target: All/Specific RTs
   - Schedule: Now/Later
   ↓
4. Preview Announcement
   ↓
5. Click "Publish"
   ↓
6. System actions:
   - Save to database
   - Trigger push notifications
   - Post to Community Feed
   - AI Assistant updated context (can answer questions about it)
   ↓
7. Confirmation: "Pengumuman terkirim ke 156 warga"
```

---

## 3. Visual Design

### 3.1 Color Palette

#### Primary Colors
- **Primary (Brand)**: `#2563EB` (Blue 600) - Trust, technology
- **Primary Hover**: `#1D4ED8` (Blue 700)
- **Primary Light**: `#DBEAFE` (Blue 100) - Backgrounds, badges

#### Semantic Colors
- **Success**: `#10B981` (Green 500) - Completed transactions, verified
- **Warning**: `#F59E0B` (Amber 500) - Pending actions, reminders
- **Danger**: `#EF4444` (Red 500) - Errors, urgent alerts
- **Info**: `#3B82F6` (Blue 500) - Notifications, tips

#### Neutral Colors
- **Text Primary**: `#111827` (Gray 900)
- **Text Secondary**: `#6B7280` (Gray 500)
- **Border**: `#E5E7EB` (Gray 200)
- **Background**: `#F9FAFB` (Gray 50)
- **Surface**: `#FFFFFF` (White)

#### AI Agent Colors
- **AI Badge**: `#8B5CF6` (Purple 500) - Distinguishes AI messages
- **AI Background**: `#F3E8FF` (Purple 50)

### 3.2 Typography

#### Font Stack
```css
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 
             'Helvetica Neue', Arial, sans-serif;
```

#### Type Scale
- **Heading 1**: 32px (2rem), font-weight: 700
- **Heading 2**: 24px (1.5rem), font-weight: 600
- **Heading 3**: 20px (1.25rem), font-weight: 600
- **Body Large**: 18px (1.125rem), font-weight: 400
- **Body**: 16px (1rem), font-weight: 400
- **Body Small**: 14px (0.875rem), font-weight: 400
- **Caption**: 12px (0.75rem), font-weight: 400

#### Line Height
- Headings: 1.2
- Body: 1.5
- Captions: 1.4

### 3.3 Spacing System (8px Grid)

```
xs:  4px  (0.25rem)
sm:  8px  (0.5rem)
md:  16px (1rem)
lg:  24px (1.5rem)
xl:  32px (2rem)
2xl: 48px (3rem)
3xl: 64px (4rem)
```

### 3.4 Iconography

**Icon Set**: Font Awesome 6 (CDN)
- **Size**: 16px (small), 24px (default), 32px (large)
- **Style**: Regular weight untuk UI, Solid untuk emphasis

**Key Icons**:
- Home: `fa-home`
- Chat: `fa-comments`
- Marketplace: `fa-store`
- AI Assistant: `fa-robot`
- Verified: `fa-badge-check`
- Calendar: `fa-calendar-days`
- Notification: `fa-bell`
- Settings: `fa-gear`

---

## 4. Component Library

### 4.1 Atomic Components

#### Button Component
```html
<!-- Primary Button -->
<button class="btn btn-primary">
  <i class="fas fa-paper-plane mr-2"></i>
  Kirim Pesan
</button>

<!-- CSS -->
.btn {
  @apply px-4 py-2 rounded-lg font-medium transition-all duration-200;
  @apply focus:outline-none focus:ring-2 focus:ring-offset-2;
}
.btn-primary {
  @apply bg-blue-600 text-white hover:bg-blue-700;
  @apply focus:ring-blue-500;
}
.btn-secondary {
  @apply bg-gray-200 text-gray-800 hover:bg-gray-300;
}
.btn-success {
  @apply bg-green-600 text-white hover:bg-green-700;
}
.btn-danger {
  @apply bg-red-600 text-white hover:bg-red-700;
}
```

#### Input Component
```html
<div class="form-group">
  <label class="form-label">Nama Lengkap</label>
  <input type="text" class="form-input" placeholder="Masukkan nama">
  <span class="form-hint">Nama sesuai KTP untuk verifikasi</span>
</div>

<!-- CSS -->
.form-group { @apply mb-4; }
.form-label { @apply block text-sm font-medium text-gray-700 mb-1; }
.form-input {
  @apply w-full px-3 py-2 border border-gray-300 rounded-lg;
  @apply focus:ring-2 focus:ring-blue-500 focus:border-transparent;
}
.form-hint { @apply text-sm text-gray-500 mt-1; }
```

#### Badge Component
```html
<!-- Verified Badge -->
<span class="badge badge-success">
  <i class="fas fa-badge-check mr-1"></i>
  Terverifikasi
</span>

<!-- CSS -->
.badge {
  @apply inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium;
}
.badge-success { @apply bg-green-100 text-green-800; }
.badge-warning { @apply bg-amber-100 text-amber-800; }
.badge-info { @apply bg-blue-100 text-blue-800; }
.badge-purple { @apply bg-purple-100 text-purple-800; }
```

#### Card Component
```html
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Tukang AC Terdekat</h3>
  </div>
  <div class="card-body">
    <!-- Content -->
  </div>
  <div class="card-footer">
    <button class="btn btn-primary w-full">Booking Sekarang</button>
  </div>
</div>

<!-- CSS -->
.card {
  @apply bg-white rounded-xl shadow-sm border border-gray-200;
  @apply overflow-hidden;
}
.card-header { @apply px-4 py-3 border-b border-gray-200; }
.card-title { @apply text-lg font-semibold; }
.card-body { @apply p-4; }
.card-footer { @apply px-4 py-3 bg-gray-50; }
```

### 4.2 Composite Components

#### AI Chat Bubble
```html
<!-- AI Message -->
<div class="chat-message chat-ai">
  <div class="chat-avatar">
    <i class="fas fa-robot"></i>
  </div>
  <div class="chat-bubble">
    <div class="chat-header">
      <span class="chat-name">Asisten RT</span>
      <span class="badge badge-purple text-xs">AI</span>
    </div>
    <div class="chat-content">
      Halo! Ada yang bisa saya bantu hari ini?
    </div>
    <div class="chat-footer">
      <span class="chat-time">10:45 AM</span>
    </div>
  </div>
</div>

<!-- User Message -->
<div class="chat-message chat-user">
  <div class="chat-bubble">
    <div class="chat-content">
      Cariin tukang AC dong
    </div>
    <div class="chat-footer">
      <span class="chat-time">10:46 AM</span>
      <i class="fas fa-check-double text-blue-500"></i>
    </div>
  </div>
  <div class="chat-avatar">
    <img src="/avatar.jpg" alt="User">
  </div>
</div>
```

#### Service Card (Marketplace)
```html
<div class="service-card">
  <div class="service-image">
    <img src="/service-ac.jpg" alt="AC Service">
    <div class="service-badge">
      <i class="fas fa-badge-check mr-1"></i>
      Terverifikasi
    </div>
  </div>
  <div class="service-content">
    <h4 class="service-title">Service AC & Isi Freon</h4>
    <div class="service-provider">
      <img src="/pak-budi.jpg" class="provider-avatar">
      <div>
        <div class="provider-name">Pak Budi</div>
        <div class="provider-rating">
          <i class="fas fa-star text-yellow-500"></i>
          4.8 (23 review)
        </div>
      </div>
    </div>
    <div class="service-meta">
      <span class="meta-item">
        <i class="fas fa-map-marker-alt"></i>
        150m dari Anda
      </span>
      <span class="meta-item">
        <i class="fas fa-clock"></i>
        Available hari ini
      </span>
    </div>
    <div class="service-footer">
      <div class="service-price">
        Mulai dari <span class="price-value">Rp 150.000</span>
      </div>
      <button class="btn btn-primary btn-sm">Booking</button>
    </div>
  </div>
</div>
```

#### Announcement Card
```html
<div class="announcement-card announcement-high">
  <div class="announcement-header">
    <div class="announcement-badge badge-danger">Penting</div>
    <div class="announcement-time">2 jam lalu</div>
  </div>
  <h3 class="announcement-title">Iuran Sampah Bulan Maret</h3>
  <p class="announcement-content">
    Bapak/Ibu warga, mohon segera membayar iuran sampah bulan Maret 
    sebesar Rp 30.000 ke bendahara RT maksimal tanggal 10 Maret 2026.
  </p>
  <div class="announcement-footer">
    <button class="btn btn-secondary btn-sm">
      <i class="fas fa-comment mr-2"></i>
      12 Komentar
    </button>
    <button class="btn btn-secondary btn-sm">
      <i class="fas fa-share mr-2"></i>
      Bagikan
    </button>
  </div>
</div>
```

---

## 5. Screen Designs (Wireframes)

### 5.1 Home Dashboard (Mobile)

```
┌─────────────────────────────┐
│ ☰  Perumahan Griya Asri  🔔│  <- Header
├─────────────────────────────┤
│ 👋 Selamat Pagi, Bu Siti   │
│ 🤖 Ada 2 pesan dari AI      │  <- Quick Status
│ 📢 3 pengumuman baru         │
├─────────────────────────────┤
│ [🔍 Tanya AI atau cari...] │  <- Search/AI Input
├─────────────────────────────┤
│ 📌 Pengumuman RT            │  <- Section Header
├─────────────────────────────┤
│ ╔═══════════════════════╗  │
│ ║ ⚠️ PENTING             ║  │
│ ║ Iuran Sampah Maret    ║  │  <- Announcement Card
│ ║ Segera bayar sebelum  ║  │
│ ║ tanggal 10 Maret...   ║  │
│ ╚═══════════════════════╝  │
├─────────────────────────────┤
│ 🛒 Jasa Terpopuler          │  <- Section Header
├─────────────────────────────┤
│ [Service Card][Service Card]│  <- Horizontal Scroll
├─────────────────────────────┤
│ 📅 Kegiatan Minggu Ini      │
├─────────────────────────────┤
│ • Kerja Bakti (Minggu 9AM) │
│ • Arisan RT 05 (Rabu 7PM)  │  <- Calendar List
├─────────────────────────────┤
│ [🏠][💬][🛒][👤]          │  <- Bottom Nav
└─────────────────────────────┘
```

### 5.2 AI Chat Interface (Mobile)

```
┌─────────────────────────────┐
│ ← Asisten RT          [•••] │  <- Header
├─────────────────────────────┤
│                             │
│  ╔════════════════════╗     │
│  ║ 🤖 Asisten RT      ║     │
│  ║ Halo Bu Siti! Ada  ║     │  <- AI Message
│  ║ yang bisa dibantu? ║     │
│  ╚════════════════════╝     │
│  10:45 AM                   │
│                             │
│              ╔═══════════╗  │
│              ║ Cariin    ║  │  <- User Message
│              ║ tukang AC ║  │
│              ╚═══════════╝  │
│              10:46 AM  ✓✓   │
│                             │
│  ╔════════════════════╗     │
│  ║ 🤖 Ketemu 3 tukang ║     │
│  ║ AC yang available: ║     │
│  ╚════════════════════╝     │
│  ┌──────────────────┐       │
│  │ 👷 Pak Budi      │       │
│  │ ⭐ 4.8 (23)     │       │  <- Service Cards
│  │ 📍 150m | 💰 150k│       │     (Inline)
│  │ [Booking]        │       │
│  └──────────────────┘       │
│  [... 2 more cards]         │
│                             │
├─────────────────────────────┤
│ [📎] [Type message...] [🎤]│  <- Input Bar
└─────────────────────────────┘
```

### 5.3 Marketplace Screen (Mobile)

```
┌─────────────────────────────┐
│ ← Marketplace         [🔍]  │  <- Header
├─────────────────────────────┤
│ [Semua ▾][Tukang][Makanan]  │  <- Category Tabs
├─────────────────────────────┤
│ [🔍 Cari jasa atau toko...] │  <- Search
├─────────────────────────────┤
│ ╔═══════════════════════╗  │
│ ║ [IMG] Service AC      ║  │
│ ║ 👤 Pak Budi          ║  │
│ ║ ⭐ 4.8 • 150m        ║  │  <- Service Card 1
│ ║ Mulai Rp 150k        ║  │
│ ║         [Booking]     ║  │
│ ╚═══════════════════════╝  │
├─────────────────────────────┤
│ ╔═══════════════════════╗  │
│ ║ [IMG] Laundry Kiloan  ║  │
│ ║ 👤 Mas Andi          ║  │  <- Service Card 2
│ ║ ⭐ 4.5 • 300m        ║  │
│ ║ Rp 7.000/kg          ║  │
│ ║         [Booking]     ║  │
│ ╚═══════════════════════╝  │
├─────────────────────────────┤
│ [...more cards...]          │
├─────────────────────────────┤
│ [🏠][💬][🛒][👤]          │  <- Bottom Nav
└─────────────────────────────┘
```

### 5.4 Profile & Settings (Mobile)

```
┌─────────────────────────────┐
│ ← Profil              [Edit]│  <- Header
├─────────────────────────────┤
│      ╔═══════╗              │
│      ║ [IMG] ║              │  <- Avatar
│      ╚═══════╝              │
│   Bu Siti Nurhaliza         │
│   ✓ Terverifikasi           │  <- Verified Badge
├─────────────────────────────┤
│ 📍 Perumahan Griya Asri     │
│    Blok C No. 12, RT 05     │  <- Address
├─────────────────────────────┤
│ 📊 Aktivitas Saya           │
├─────────────────────────────┤
│ • 12 Transaksi selesai      │
│ • Rating 4.9/5.0            │  <- Stats
│ • Member sejak Jan 2026     │
├─────────────────────────────┤
│ ⚙️ Pengaturan               │
├─────────────────────────────┤
│ [Notifikasi          >]     │
│ [Privasi & Keamanan  >]     │
│ [Metode Pembayaran   >]     │  <- Settings Menu
│ [Bahasa & Region     >]     │
│ [Bantuan & Support   >]     │
├─────────────────────────────┤
│ 💎 Upgrade ke Premium       │
│ Unlock AI Concierge & more  │  <- Upsell Banner
│ [Lihat Paket]               │
├─────────────────────────────┤
│ [Logout]                    │  <- Logout Button
├─────────────────────────────┤
│ [🏠][💬][🛒][👤]          │  <- Bottom Nav
└─────────────────────────────┘
```

### 5.5 Admin Dashboard (Desktop)

```
┌───────────────────────────────────────────────────────────┐
│ ☰ Admin Dashboard  |  RT 05 RW 03  |  Bu Siti (Admin)  🔔│
├─────────────┬─────────────────────────────────────────────┤
│ 🏠 Dashboard│  📊 Statistik Bulan Ini                     │
│ 👥 Members  │  ┌──────────────────────────────────────┐   │
│ 📢 Announce │  │ 156 Total Warga | 124 Active (79%)  │   │
│ 💰 Finance  │  │ 45 Transaksi | Rp 2.3jt GMV        │   │
│ 📊 Analytics│  │ 12 Layanan Aktif | 4.7 Avg Rating  │   │
│ ⚙️ Settings │  └──────────────────────────────────────┘   │
│             │                                              │
│             │  📈 Grafik Aktivitas (7 Hari Terakhir)      │
│             │  [Line Chart showing DAU/MAU]                │
│             │                                              │
│             │  📢 Pengumuman Terbaru                       │
│             │  ┌────────────────────────────────────────┐ │
│             │  │ Iuran Sampah Maret                     │ │
│             │  │ Status: Published | Views: 142/156     │ │
│             │  │ [Edit] [Delete]                        │ │
│             │  └────────────────────────────────────────┘ │
│             │  [+ Buat Pengumuman Baru]                   │
│             │                                              │
│             │  💼 Transaksi Pending                        │
│             │  ┌────────────────────────────────────────┐ │
│             │  │ Bu Ani → Pak Budi (Service AC)         │ │
│             │  │ Rp 150.000 | Menunggu Konfirmasi      │ │
│             │  │ [Approve] [Reject]                     │ │
│             │  └────────────────────────────────────────┘ │
└─────────────┴─────────────────────────────────────────────┘
```

---

## 6. Interaction Patterns

### 6.1 AI Conversation Flow

#### Pattern: Progressive Disclosure
```
User: "Cariin tukang AC"
  ↓
AI: "Ketemu 3 tukang AC. Mau langsung booking atau lihat detail dulu?"
[CTA: Langsung Booking] [CTA: Lihat Detail]
  ↓
User clicks: "Langsung Booking"
  ↓
AI: "Pilih salah satu:"
[Card 1: Pak Budi] [Card 2: Mas Andi] [Card 3: Bang Yudi]
  ↓
User clicks: "Pak Budi"
  ↓
AI: "Mau jam berapa? Pak Budi available:"
[Time Slots: 14.00] [15.00] [16.00] [17.00]
  ↓
User clicks: "15.00"
  ↓
AI: "Booking confirmed! Pak Budi akan datang jam 15.00 hari ini."
[Detail Booking] [Chat dengan Pak Budi]
```

#### Pattern: Contextual Suggestions
```
Scenario: User frequently books laundry service

AI proactive message (unprompted):
"Halo Bu Siti! Sudah 2 minggu sejak laundry terakhir. 
Mau booking Mas Andi lagi? Dia lagi available minggu ini."

[Quick Actions]
[✓ Ya, booking] [Nanti dulu] [Ganti penyedia]
```

### 6.2 Error Handling

#### Pattern: Graceful Degradation
```javascript
// When AI is down/slow
if (aiResponseTime > 10000) {
  showFallbackMessage(
    "AI sedang lambat. Mau cari manual aja?",
    [
      { text: "Browse Marketplace", action: navigateToMarketplace },
      { text: "Tunggu AI", action: retryAI }
    ]
  );
}
```

#### Pattern: Clear Error Messages
```
❌ Error yang buruk:
"Error 500: Internal Server Error"

✅ Error yang baik:
"Ups, ada masalah sementara. Coba lagi dalam beberapa saat ya.
[Coba Lagi] [Hubungi Support]"
```

### 6.3 Loading States

#### Pattern: Skeleton Screens (No spinners!)
```html
<!-- Loading state untuk Service Card -->
<div class="service-card animate-pulse">
  <div class="h-48 bg-gray-200 rounded-t-xl"></div>
  <div class="p-4">
    <div class="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
    <div class="h-4 bg-gray-200 rounded w-1/2"></div>
  </div>
</div>
```

#### Pattern: Optimistic UI Updates
```javascript
// User sends message
addMessageToUI(userMessage); // Show immediately
sendMessageToServer(userMessage).catch(() => {
  markMessageAsFailed(userMessage); // Show retry button
});
```

---

## 7. Responsive Behavior

### 7.1 Breakpoint Strategy

#### Mobile (< 640px)
- Single column layout
- Bottom navigation (Home, Chat, Marketplace, Profile)
- Full-width cards
- Touch-optimized buttons (min 44x44px)
- Collapsible sections

#### Tablet (640px - 1024px)
- Two-column layout where appropriate
- Side navigation drawer (swipe from left)
- Grid layout for marketplace (2 columns)
- Larger cards with more info visible

#### Desktop (> 1024px)
- Three-column layout (sidebar, main, detail panel)
- Persistent sidebar navigation
- Grid layout for marketplace (3-4 columns)
- Hover states and tooltips
- Keyboard shortcuts

### 7.2 Adaptive Content

#### Text Truncation
- Mobile: 2-line truncation for descriptions
- Tablet: 3-line truncation
- Desktop: Full text or 5-line truncation

#### Image Optimization
- Mobile: 480px width, WebP format
- Tablet: 768px width
- Desktop: 1200px width
- Lazy loading for images below the fold

---

## 8. Accessibility (A11y)

### 8.1 WCAG 2.1 AA Compliance

#### Color Contrast
- Normal text: 4.5:1 minimum
- Large text (18px+): 3:1 minimum
- Interactive elements: 3:1 minimum

#### Keyboard Navigation
- All interactive elements focusable via Tab
- Clear focus indicators (2px blue outline)
- Logical tab order (top to bottom, left to right)
- Escape key closes modals/dialogs

#### Screen Reader Support
- Semantic HTML (header, nav, main, article, aside, footer)
- ARIA labels for icons and buttons
- Alt text for all images
- Live regions for dynamic content (ARIA-live)

### 8.2 Inclusive Design

#### Font Size
- Minimum 16px for body text
- User can increase font size (browser zoom) without layout breaking
- Relative units (rem, em) instead of fixed px

#### Touch Targets
- Minimum 44x44px (iOS HIG guideline)
- 8px spacing between adjacent targets

#### Language Support
- Primary: Bahasa Indonesia
- Fallback: English
- RTL support for future Arabic support

---

## 9. Animation & Motion

### 9.1 Animation Principles

#### Principle 1: Purposeful Motion
- Animations harus memiliki tujuan (guide attention, provide feedback)
- Durasi: 200-300ms untuk transitions, 300-500ms untuk complex animations
- Easing: ease-out untuk masuk, ease-in untuk keluar

#### Principle 2: Performance
- Use CSS transforms (translate, scale, rotate) over position changes
- Use `will-change` for animating elements
- Avoid animating width, height, or margin (causes reflow)

#### Principle 3: Respect User Preferences
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 9.2 Key Animations

#### Page Transitions
```css
.page-enter {
  opacity: 0;
  transform: translateY(20px);
}
.page-enter-active {
  opacity: 1;
  transform: translateY(0);
  transition: all 300ms ease-out;
}
```

#### Message Send Animation
```css
.message-sent {
  animation: slideInRight 200ms ease-out;
}
@keyframes slideInRight {
  from { transform: translateX(20px); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}
```

#### AI Typing Indicator
```css
.typing-indicator span {
  animation: bounce 1.4s infinite;
}
.typing-indicator span:nth-child(2) {
  animation-delay: 0.2s;
}
.typing-indicator span:nth-child(3) {
  animation-delay: 0.4s;
}
@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-10px); }
}
```

---

## 10. Dark Mode (Future Enhancement)

### 10.1 Color Palette (Dark)

```css
:root[data-theme="dark"] {
  --color-bg-primary: #111827;    /* Gray 900 */
  --color-bg-secondary: #1F2937;  /* Gray 800 */
  --color-bg-tertiary: #374151;   /* Gray 700 */
  
  --color-text-primary: #F9FAFB;  /* Gray 50 */
  --color-text-secondary: #D1D5DB;/* Gray 300 */
  
  --color-border: #4B5563;        /* Gray 600 */
  
  /* Brand colors remain same for consistency */
  --color-primary: #3B82F6;
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-danger: #EF4444;
}
```

### 10.2 Implementation Strategy

```javascript
// Detect user preference
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Apply theme
document.documentElement.setAttribute(
  'data-theme', 
  prefersDark ? 'dark' : 'light'
);

// Save to localStorage
localStorage.setItem('theme', prefersDark ? 'dark' : 'light');
```

---

## 11. Performance Budget

### 11.1 Metrics Targets

| Metric | Target | Critical Threshold |
|--------|--------|-------------------|
| **First Contentful Paint (FCP)** | < 1.5s | 3s |
| **Largest Contentful Paint (LCP)** | < 2.5s | 4s |
| **Time to Interactive (TTI)** | < 3.5s | 7s |
| **Cumulative Layout Shift (CLS)** | < 0.1 | 0.25 |
| **First Input Delay (FID)** | < 100ms | 300ms |

### 11.2 Asset Budget

| Asset Type | Budget | Max Size |
|------------|--------|----------|
| **HTML** | 30KB | 50KB |
| **CSS** | 50KB | 100KB |
| **JavaScript (Initial)** | 150KB | 250KB |
| **Images (Total)** | 500KB | 1MB |
| **Fonts** | 100KB | 150KB |
| **Total Page Weight** | 1MB | 2MB |

### 11.3 Optimization Strategies

- **Code Splitting**: Load route-specific JS only when needed
- **Lazy Loading**: Images below fold, non-critical components
- **CDN Usage**: TailwindCSS, Font Awesome via CDN
- **Compression**: Gzip/Brotli for all text assets
- **Caching**: Aggressive caching for static assets (1 year)

---

## 12. Design Tokens (CSS Variables)

```css
:root {
  /* Colors */
  --color-primary: #2563EB;
  --color-primary-hover: #1D4ED8;
  --color-primary-light: #DBEAFE;
  
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-danger: #EF4444;
  --color-info: #3B82F6;
  
  --color-text-primary: #111827;
  --color-text-secondary: #6B7280;
  --color-border: #E5E7EB;
  --color-bg-primary: #FFFFFF;
  --color-bg-secondary: #F9FAFB;
  
  /* Spacing (8px grid) */
  --space-xs: 0.25rem;   /* 4px */
  --space-sm: 0.5rem;    /* 8px */
  --space-md: 1rem;      /* 16px */
  --space-lg: 1.5rem;    /* 24px */
  --space-xl: 2rem;      /* 32px */
  --space-2xl: 3rem;     /* 48px */
  --space-3xl: 4rem;     /* 64px */
  
  /* Typography */
  --font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  --font-size-xs: 0.75rem;   /* 12px */
  --font-size-sm: 0.875rem;  /* 14px */
  --font-size-base: 1rem;    /* 16px */
  --font-size-lg: 1.125rem;  /* 18px */
  --font-size-xl: 1.25rem;   /* 20px */
  --font-size-2xl: 1.5rem;   /* 24px */
  --font-size-3xl: 2rem;     /* 32px */
  
  /* Border Radius */
  --radius-sm: 0.375rem;  /* 6px */
  --radius-md: 0.5rem;    /* 8px */
  --radius-lg: 0.75rem;   /* 12px */
  --radius-xl: 1rem;      /* 16px */
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
  
  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 200ms ease;
  --transition-slow: 300ms ease;
}
```

---

## 13. Prototype & Testing

### 13.1 Design Tools
- **Wireframing**: Excalidraw (quick sketches)
- **High-Fidelity**: Figma (if needed for investor pitch)
- **Prototyping**: Code directly in HTML/CSS (faster iteration)

### 13.2 Usability Testing Plan

#### Test 1: First-Time User Onboarding
**Participants**: 5 users (mix of ages 25-55)  
**Tasks**:
1. Sign up and join community
2. Complete profile setup
3. Send first message to AI
4. Find and book a service

**Success Metrics**:
- < 5 minutes untuk complete onboarding
- 0 errors during sign-up flow
- 80%+ task completion rate

#### Test 2: AI Chat Usability
**Participants**: 5 users (existing chat app users)  
**Tasks**:
1. Ask AI untuk cari tukang AC
2. Compare 3 service providers
3. Complete booking via AI chat

**Success Metrics**:
- < 3 messages untuk complete booking
- 90%+ satisfaction score
- 0 misunderstood intents

#### Test 3: Marketplace Discovery
**Participants**: 5 users (marketplace app users)  
**Tasks**:
1. Browse services by category
2. Filter by distance and rating
3. Read reviews and book

**Success Metrics**:
- < 2 minutes to find desired service
- 100% found filtering intuitive
- 80%+ completed booking

---

## 14. Design System Maintenance

### 14.1 Component Versioning
- All components documented in `/docs/components/`
- Version number in component files (e.g., `Button v1.2.0`)
- Changelog for breaking changes

### 14.2 Design Review Process
1. Designer creates component mockup
2. Developer implements in code
3. Peer review for accessibility & performance
4. User testing (if major change)
5. Merge to main branch

### 14.3 Regular Audits
- **Monthly**: Accessibility audit (WAVE, Lighthouse)
- **Quarterly**: Performance audit (WebPageTest, SpeedCurve)
- **Bi-annually**: Full design system review

---

## Document Control

**Version History**:
- v1.0.0 (Feb 16, 2026): Initial Design Document

**Related Documents**:
- Product Requirements Document (PRD.md)
- Architecture Document (ARCHITECTURE.md)
- TODO Document (TODO.md)

**Design Assets**:
- Figma Link: TBD
- Icon Library: Font Awesome 6
- Image Assets: `/public/static/images/`

**Status**: ✅ Ready for Development

---

*End of Design Document*
