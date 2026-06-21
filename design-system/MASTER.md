# Asami Global — Design System (MASTER)

> **Global Source of Truth.** Asami Global — premium trans-Pacific diplomacy, Olympic legacy, sports diplomacy, cultural exchange, education diplomacy, and cultural commerce platform.
>
> **Stack:** Next.js (App Router) + Tailwind CSS.
> **Lineage:** Adapted from `DESIGN.md` (warm editorial "Mastercard" language) and re-tuned for international diplomacy, Olympic legacy, and a government-ready, coastal, trustworthy tone.
>
> **How to use this file:** When building any page, first check `design-system/pages/<page>.md`. If it exists, its rules **override** this Master. Otherwise this file is authoritative. Reference color names *and* hex, name the radius/spacing token, and describe the intended *feel* (editorial, diplomatic, coastal) alongside the measurement.

---

## 0. Brand Foundation

### 0.1 What Asami Global is
Asami Global Co., Ltd. (アサミグローバル株式会社) is the architect of a **Trans-Pacific Diplomacy & Commercialization Platform** — converting real-world exchange activities into scalable, government-aligned, revenue-generating international systems. Founded January 2018 in Tokyo by **Jon Omori (ジョン大森)**, former USA Gymnastics National Team member, 28-year global investment banker, and USOPC Japan Special Advisor who personally secured and managed **14 of 24** registered Team USA Host Towns across Japan.

The website is the public face of an institution that **governments, Olympic bodies, and corporate partners must take seriously.** Every design decision serves one of two jobs: **establish legitimacy** or **tell the human story** behind it.

### 0.2 Positioning statement
> Premium trans-Pacific diplomacy — where Olympic legacy, sports, culture, education, and commerce become one repeatable, government-aligned system. *Olympic Legacy in Action. From Shizuoka to the World.*

### 0.3 Audience (priority order)
| Tier | Who | What they need from the design |
|------|-----|--------------------------------|
| 1 — Government / Institutional | Japanese municipalities (Makinohara, Shizuoka Pref.), USOPC & NGBs, U.S.-Japan Council, consulates | Proof, credentials, document-grade trust, bilingual, accessible |
| 2 — Commercial / Partners | Sponsors, tourism boards, Makinohara green-tea export buyers | Clear value, premium feel, ROI/partnership pathways |
| 3 — Athletes / Foundations / Media | Moore Aloha Foundation, surf federations, regional + national press | Story, imagery, athlete-forward, shareable |

### 0.4 Brand personality
**Warm · Editorial · Trustworthy · Government-ready · Coastal.**
Diplomatic gravitas without coldness. Premium without flash. Coastal warmth without tropical kitsch. It should feel like a beautifully designed annual report from an Olympic committee, printed on warm paper, photographed at golden hour on Shizunami Beach.

### 0.5 Voice & tone (for UI copy)
- **Confident, plain, specific.** Lead with verifiable facts ("14 of 24 Host Towns," "USOPC Certificate of Appreciation," "Carissa Moore — first women's Olympic surfing gold").
- **Bilingual-first.** EN / 日本語 parity. Never auto-translate proper nouns; preserve official Japanese names (牧之原市, 静岡県).
- **No hype words** ("revolutionary," "world-class" without proof). Credibility comes from named institutions, dates, and signatories.
- **Eyebrow labels** categorize ("• SPORTS DIPLOMACY," "• OLYMPIC LEGACY").

### 0.6 Design north star (from the ui-ux-pro-max generator)
- **Pattern:** Minimal & Direct — Hero → Pillars/Proof → CTA, primary CTA above the fold.
- **Style baseline:** *Accessible & Ethical* — high contrast, 16px+ text, keyboard nav, semantic HTML, WCAG-minded (target AA, reach AAA on body text). This is a government/public-facing platform; accessibility is non-negotiable.
- **Anti-patterns to avoid (hard rules):** ornate decoration, low contrast, gratuitous motion, and **AI purple/pink gradients**. See §13.

---

## 1. Visual Theme & Atmosphere

Asami Global's canvas is a **warm putty cream** — the paper of a premium bilingual annual report, never sterile white. On that canvas, two material worlds coexist:

1. **Editorial paper** (cream surfaces, hairline rules, serif headlines, document-style credential cards) → carries *trust and legitimacy*.
2. **Coastal media** (full-bleed ocean/Olympic photography in soft stadium frames, circular athlete portraits, golden-hour warmth) → carries *the human story and energy*.

The connective signature motif is the **Trans-Pacific Arc**: thin, hand-traced curved lines (Hinomaru Vermilion) that imply the Japan ↔ Hawaii ↔ California corridor — re-themed from DESIGN.md's "orbital arcs." Circular portraits of athletes and partners feel like nodes on this corridor.

Deep sections and the footer drop into **Pacific Navy** — the ocean at depth, and the color of diplomatic formality.

**Key characteristics**
- Warm Canvas Cream (`#F4F1EA`) body — every surface tinted, never pure white.
- Two-axis type: **editorial serif display** + **clean sans** body, with **first-class Japanese**.
- Soft radii for media (stadium heroes, circular portraits) tempered by **moderate, document-like button radii** for institutional trust.
- **Pacific Navy** primary brand color for deep sections, footer, and diplomatic CTAs.
- **Hinomaru Vermilion** as the single restrained warm accent (eyebrow dots, arcs, key highlights).
- **Sencha Green** thread for the cultural-commerce / Makinohara green-tea story.
- Whisper of **Brass** for Olympic-legacy / medal accents only.
- Credential "dossier" cards: hairline-bordered, document-styled, for USOPC letters, press, and stats.
- Eyebrow labels: tiny accent dot + uppercase tracked label.
- Bilingual EN / 日本語 toggle treated as a first-class navigation element.

---

## 2. Color System

> Warm editorial base + diplomatic depth + one warm accent. High-contrast and WCAG-minded. **No purple/pink gradients.**

### 2.1 Surfaces
| Token | Name | Hex | Role |
|-------|------|-----|------|
| `cream` | Canvas Cream | `#F4F1EA` | Default body background — warm putty paper. Never pure white. |
| `sand` | Lifted Sand | `#FBF9F4` | Raised/nested sections — "paper on paper." |
| `mist` | Sea Mist | `#ECF0EF` | Cool alternate surface for subtle banding / data blocks. |
| `white` | White | `#FFFFFF` | Floating nav pill, cards, satellite CTAs, document cards. |

### 2.2 Ink & text
| Token | Name | Hex | Role |
|-------|------|-----|------|
| `ink` | Ink | `#17150F` | Primary headlines + body text + primary button fill. Warm near-black. |
| `charcoal` | Charcoal | `#3A372F` | Softer body / secondary headings. |
| `stone` | Stone Gray | `#5F5A4E` | Muted secondary text, captions, metadata. Meets ≥4.5:1 on cream. |
| `whisper` | Whisper Taupe | `#C9C2B4` | Decorative only (ghost watermark tint, disabled). Never body text. |

### 2.3 Brand & accent
| Token | Name | Hex | Role |
|-------|------|-----|------|
| `navy` | Pacific Navy | `#15324B` | **Primary brand.** Deep sections, footer, diplomatic CTAs, links. Ocean + government. |
| `navy-deep` | Deep Pacific | `#0E2438` | Darkest navy — footer base, dark hero overlays. |
| `navy-soft` | Harbor Blue | `#2C5572` | Navy hover/secondary, chart accents, hairlines on dark. |
| `vermilion` | Hinomaru Vermilion | `#C5462C` | **Warm signal accent.** Eyebrow dots, trans-Pacific arcs, key highlights, accent CTA. Rising-sun red + coastal warmth. Use sparingly. |
| `vermilion-soft` | Coral Glow | `#E06B4E` | Light accent — active carousel dots, decorative arcs, hover tint. |
| `sencha` | Sencha Green | `#5C7349` | Cultural-commerce / Makinohara green-tea thread, success, nature. |
| `brass` | Brass | `#A98545` | Olympic-legacy / medal hairline accent. Very sparing — never fills large areas. |

### 2.4 Semantic
| Token | Hex | Role |
|-------|-----|------|
| `link` | `#15324B` (navy) → hover `#2C5572` | Inline links. (Vermilion is decorative, not a link color.) |
| `success` | `#5C7349` (sencha) | Confirmations, "verified," form success. |
| `warning` | `#A9742B` | Cautions (warm amber, not yellow). |
| `error` | `#9E2B20` | Errors (deep brick, harmonized with vermilion). |
| `focus-ring` | `#2C5572` | Visible focus outline (3px, see §11). |

### 2.5 Usage rules
- **Default every page background to Canvas Cream**, not white. This single rule sets the editorial mood.
- **Three-surface rhythm:** Canvas Cream → Lifted Sand → Pacific Navy (deep/footer). Build vertical rhythm by alternating these.
- **Vermilion is precious.** Eyebrow dots, ≤1 key highlight per section, arcs, and at most one accent CTA per viewport. If a section already has navy CTAs, vermilion stays decorative.
- **Navy is the workhorse brand color** for trust: CTAs in government/partnership contexts, links, footer, deep media overlays.
- **Sencha** appears only on the cultural-commerce / green-tea thread and success states — it keeps that storyline visually coherent.
- **Brass** is a hairline/eyebrow accent for Olympic-legacy credentials (medal motif). Never a button fill, never a large fill.
- **No gradients in core UI.** The only "gradient" feeling is (a) photographic golden-hour imagery and (b) soft large-radius shadows. Explicitly **no purple/pink/AI gradients.**
- **Contrast floor:** body text ≥ 4.5:1; large display text ≥ 3:1. Vermilion and brass are below AA for small text on cream — use them at large sizes or as decoration only.

---

## 3. Typography

A two-axis editorial system: an **editorial serif** for display (warmth + journalistic trust) and a **clean grotesque sans** for UI/body, with **first-class Japanese** via Noto. This honors both "premium editorial" and "government-ready/bilingual."

### 3.1 Families
| Role | Font | Fallback | Notes |
|------|------|----------|-------|
| Display / Headlines (EN) | **Newsreader** | `Georgia, 'Times New Roman', serif` | Editorial serif designed for screen; warm, journalistic, trustworthy. |
| UI / Body (EN) | **Inter** | `system-ui, -apple-system, 'Segoe UI', sans-serif` | Clean, neutral, highly legible at small sizes. |
| Display (JP) | **Noto Serif JP** | `'Hiragino Mincho ProN', 'Yu Mincho', serif` | Mincho for headlines + formal Japanese. |
| UI / Body (JP) | **Noto Sans JP** | `'Hiragino Sans', 'Yu Gothic', sans-serif` | Gothic for UI + body Japanese. |
| Eyebrow / Labels | **Inter** | — | Uppercase, tracked. Use Noto Sans JP for Japanese eyebrows (no uppercase transform on JP). |
| Tabular / Stats | **Inter** (`font-feature-settings: 'tnum'`) | — | For "14 / 24," dates, metrics. |

> **Why not a single sans (as DESIGN.md uses)?** Diplomacy + Olympic legacy + long-form credibility copy benefit from the gravitas and editorial warmth of a serif headline. The serif/sans contrast also separates *story* (serif) from *system* (sans).

### 3.2 Type scale (desktop → mobile)
| Role | Font | Size (px) | Weight | Line height | Tracking | Notes |
|------|------|-----------|--------|-------------|----------|-------|
| Display / Hero H1 | Newsreader | 64 → 40 | 500 | 1.05 | -1.5% | Tight, editorial. Allow optical italics for pull phrases. |
| H2 (section) | Newsreader | 40 → 30 | 500 | 1.15 | -1% | Section titles, ghost-watermark headlines. |
| H3 (card / sub) | Newsreader | 26 → 22 | 500 | 1.2 | -0.5% | Card titles, pillar names. |
| H4 (eyebrow-adjacent) | Inter | 18 → 16 | 600 | 1.3 | 0 | Small headings inside dense UI. |
| Eyebrow / Label | Inter | 13 | 700 | 1 | +6% (uppercase) | Paired with accent dot. JP: 13px Noto Sans, no uppercase, +2% tracking. |
| Lead paragraph | Inter | 20 → 18 | 400 | 1.55 | 0 | Intro/mission copy. |
| Body | Inter | 17 → 16 | 400 | 1.6 | 0 | Default reading. ≥16px floor for accessibility. |
| Body small / caption | Inter | 14 | 400 | 1.5 | 0 | Captions, credentials metadata, footnotes. Color `stone`. |
| Button label | Inter | 16 | 600 | 1 | -1% | Compact, no transform. |
| Stat numeral | Newsreader | 56 → 40 | 500 | 1 | -2% | Big credibility numbers ("14 / 24"). |

### 3.3 Principles
- **Serif for story, sans for system.** Headlines, pull quotes, and big stats in Newsreader; everything functional in Inter.
- **Tight negative tracking on display serif** (−0.5% to −1.5%) for editorial density.
- **Reading measure 60–75ch** for credibility/long-form blocks — never full-bleed paragraphs.
- **One eyebrow style only** (13px / 700 / +6% / uppercase + accent dot). Don't uppercase anything larger.
- **Japanese never gets letter-spacing tricks or uppercase.** Switch family via `:lang(ja)`; preserve official forms.
- **Numbers are credibility** — set key stats large in Newsreader with tabular figures.

---

## 4. Spacing, Grid & Radius

### 4.1 Spacing scale (base 8px)
`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96 · 128 · 160`
- **Section vertical padding:** 96–128px desktop, 56–72px mobile.
- **Card padding:** 32–40px desktop, 24px mobile.
- **Nav floats** ~20–24px from viewport top.
- Whitespace is structure: let credential and pillar sections breathe (≥96px between major blocks).

### 4.2 Grid & container
- **Max content width:** 1200px (`max-w-[1200px]`), wide cap 1320px. Horizontal gutter 24px mobile → 48–80px desktop.
- **12-column** implied; practical layouts: 2-up asymmetric editorial (headline left / body right), full-bleed media, and **4-up pillar grid**.
- **Pillar grid:** 4 columns desktop → 2 tablet → 1 mobile.
- **Athlete portraits:** asymmetric "corridor" placement on desktop, connected by trans-Pacific arcs; clean centered stack on mobile (arcs removed).

### 4.3 Radius scale (tempered for institutional trust)
| Token | px | Use |
|-------|----|-----|
| `xs` | 6 | Chips, tags, input corners, small dossier elements |
| `sm` | 10 | Default cards, credential dossier cards |
| `md` | 14 | **Buttons (primary/secondary)** — softened but document-credible |
| `lg` | 24 | Large feature cards, image cards |
| `xl` | 40 | **Hero stadium media frames**, large media containers |
| `pill` | 999 | Floating nav, eyebrow chips, language toggle, filter pills |
| `full` | 50% | Circular athlete/partner portraits, satellite CTAs, icon buttons |

> **Deviation from DESIGN.md (intentional):** DESIGN.md commits to extreme radii everywhere (20/40/999). Asami Global keeps the soft **stadium media (40)**, **circular portraits (50%)**, and **pill nav (999)** for editorial warmth, but pulls **buttons back to 14px** and **cards to 10px** so the platform reads as document-credible and government-ready, not consumer-playful.

---

## 5. Elevation & Depth

| Level | Shadow | Use |
|-------|--------|-----|
| 0 | none | Default — most surfaces sit flat on cream (paper feel). |
| 1 | `0 4px 24px rgba(17,21,11,0.05)` | Floating nav pill, resting cards — barely-there lift. |
| 2 | `0 18px 48px rgba(17,21,11,0.08)` | Hero media frame, elevated feature cards — soft halo. |
| 3 | `0 30px 80px rgba(14,36,56,0.18)` | Rare, dramatic — a single feature tile or modal. |

**Philosophy:** shadows are atmospheric cushioning, not directional light — large spread, low opacity. Prefer **hairline borders** (`1px solid rgba(17,21,11,0.10)`) for functional delineation (inputs, dossier cards, dividers). On navy surfaces use `1px solid rgba(255,255,255,0.14)`.

**Decorative depth:** trans-Pacific arcs (1–1.5px Vermilion), ghost watermark headlines (cream-on-cream / `whisper`), and golden-hour photographic edges fading into the canvas.

---

## 6. Core Components

### 6.1 Buttons
**Primary — Ink**
- Fill `ink #17150F`, text `cream #F4F1EA`, radius `md (14px)`, padding `12px 28px`, Inter 16/600, tracking −1%.
- Hover: lighten to `#262218` + Level-1 shadow (no scale/layout shift). Active: 1px inset.
- Use for: most marketing CTAs ("Explore the Platform," "Read the Story").

**Diplomatic — Navy**
- Fill `navy #15324B`, text `white`, radius `md`, padding `12px 28px`.
- Hover: `navy-soft #2C5572`.
- Use for: government/partnership/contact CTAs ("Partner With Us," "Government Inquiries," "お問い合わせ").

**Secondary — Outline**
- Bg `white` (or transparent on cream), text `ink`, border `1.5px solid ink`, radius `md`.
- Hover: bg `sand`.
- Use for: secondary action paired with a primary.

**Accent — Vermilion (rare)**
- Fill `vermilion #C5462C`, text `white`, radius `md`. **Max one per viewport**, for a single high-energy moment (e.g., "Watch the Exchange").

**Satellite — Circular micro-CTA**
- `white` circle 52–56px, `ink` arrow (→) ~20px, radius `full`. Docks bottom-right of a circular portrait, protruding ~40% outside. Entry point into athlete/partner profiles.

**Icon button**
- 44–48px, radius `full`, `1px solid ink/15%` on cream or borderless over media. Carousel, play/pause, language toggle, search.

### 6.2 Cards & containers
**Hero stadium media frame**
- Radius `xl (40px)`, full-bleed minus gutters, ~60–70vh, dark navy/photo background, optional `navy-deep` overlay at 30–45% for text legibility. No border; Level-2 shadow optional.

**Pillar card** (Sports / Cultural / Education / Commerce)
- Bg `white` or `sand`, radius `lg (24px)`, padding 32–40px, hairline border.
- Eyebrow (dot + label) → H3 pillar name (Newsreader) → 2–3 line description → text link with arrow.
- **Sports** card may carry a subtle vermilion top hairline to signal "primary visibility engine."

**Athlete / partner portrait**
- Square photo cropped to perfect circle, 260–340px desktop / ~200px mobile, radius `full`.
- Satellite CTA bottom-right; eyebrow caption below (name + role, e.g., "CARISSA MOORE · 4× WSL World Champion").
- Connected to neighbors by trans-Pacific arcs on desktop.

**Credential / dossier card** (the trust workhorse)
- Bg `white`, radius `sm (10px)`, hairline border `ink/10%`, padding 28–32px.
- Structure: small issuer logo/seal → document title → key line / signatories → date + source tag (`stone`, 14px).
- Use for: USOPC Thank-You Letter (Rick Adams / Finbarr Kirwan), Certificate of Appreciation, Bloomberg/Asahi/Shizuoka/Yomiuri press, "14 of 24 Host Towns" stat.
- Optional brass hairline at top for Olympic-legacy credentials.

**Stat block**
- Big Newsreader numeral (`ink` or `navy`) + label (Inter 14, `stone`). E.g., **14 / 24** Host Towns · **15** prefectures · **28** years · **4** diplomacy pillars.

**Quote / pull-quote**
- Newsreader italic, 24–32px, `ink`; attribution in Inter 14 `stone`. Optional oversized vermilion quotation mark (decorative). For founder & athlete quotes.

### 6.3 Navigation
**Floating nav pill (desktop)**
- `white` pill, radius `pill`, padding ~14px 32px, Level-1 shadow, ~20–24px from top, centered, `max-w-[1200px]`.
- Left: Asami Global wordmark (Newsreader or custom). Center: primary links — *Platform · Four Pillars · Surf Exchange · Founder · Credentials · Contact* (cap at 6). Right: **EN / 日本語 toggle** (pill) + optional contact button.
- Links: `ink`, Inter 16/500, no underline; active link gets a vermilion dot or underline.

**Mobile nav**
- Pill collapses to wordmark + language toggle + hamburger. Menu opens full-screen overlay on `cream`, links stacked in Newsreader, language toggle prominent.

**Footer (Pacific Navy)**
- Bg `navy-deep #0E2438`, text `white`. Large conversational H2 (Newsreader) e.g., "Let's build the next Olympic legacy together. / 次のレガシーを、ともに。"
- 4-column link grid; uppercase muted column headers (Inter 12–13 / 700 / +6%, `rgba(255,255,255,0.6)`).
- **Two-base block:** Tokyo HQ + Makinohara coastal office (Shizunami Beach) addresses.
- Networks row: U.S.-Japan Council · TELL Japan · Tokyo American Club · USOPC alumni.
- Bottom row (above `rgba(255,255,255,0.14)` divider): bilingual copyright, privacy, language pill, social icons (LinkedIn, YouTube, X) as SVG.

### 6.4 Inputs & forms (partnership / contact)
- Field: bg `white`, border `1px solid ink/15%`, radius `xs–sm`, padding 12px 16px, Inter 16 (≥16px to prevent iOS zoom). Focus: `navy-soft` border + 3px focus ring.
- Labels always visible above field (never placeholder-only). Bilingual labels.
- Submit: Navy diplomatic button. Show inline success in `sencha`.

### 6.5 Signature motifs
- **Trans-Pacific Arc:** 1–1.5px `vermilion`/`vermilion-soft` curved line implying Japan ↔ Hawaii ↔ California. Appears only in athlete/portrait/map sections; removed on mobile.
- **Corridor map:** stylized Pacific with three nodes (Shizuoka/Makinohara · Hawaii · California/San Clemente) and a "→ LA 2028" end marker. Restrained line work, not a busy infographic.
- **Ghost watermark headline:** cream-on-cream (`whisper`) Newsreader text behind portraits/sections to set theme.
- **Eyebrow dot:** small `vermilion` (or `brass` for legacy) dot before uppercase labels — a required identity detail.

---

## 7. Imagery & Iconography

- **Photography:** documentary, golden-hour, coastal. Surf/ocean (Shizunami), athletes in action, host-town community moments, green-tea fields, formal diplomatic moments (tea ceremony, signings). Warm white balance to match the cream canvas; subjects fade toward the canvas at circular crops.
- **Crops:** 1:1 → circle (athletes/partners), 16:9+ (hero/media), 4:5 (editorial portraits).
- **Icons:** SVG only — **Lucide** or **Heroicons**, 24×24 viewBox, `w-6 h-6`, stroke ~1.75. **No emoji as icons.**
- **Logos/seals:** use official assets (USOPC, U.S.-Japan Council, partner municipalities, press mastheads). Render credential seals at document quality; never fake or distort.
- **Alt text:** descriptive and bilingual where appropriate. All images require alt.

---

## 8. Homepage Structure (Reference)

Order, following the *Minimal & Direct* + *Hero → Proof → Pillars → CTA* patterns, adapted for credibility-heavy diplomacy:

1. **Floating nav pill** — wordmark · Platform · Four Pillars · Surf Exchange · Founder · Credentials · Contact · EN/日本語.
2. **Hero** — stadium media frame (coastal/Olympic imagery), eyebrow "• OLYMPIC LEGACY IN ACTION," Newsreader H1 ("Trans-Pacific Diplomacy, Built to Last"), lead line, **Ink primary CTA + Navy diplomatic CTA**.
3. **Trust bar** — logos (USOPC, U.S.-Japan Council, USA Surfing, Makinohara City) + headline stat **"14 of 24 Team USA Host Towns secured & managed."**
4. **Mission statement** — 2-up editorial with ghost watermark; the Trans-Pacific Diplomacy & Commercialization mandate.
5. **Four-Pillar Framework** — 4 cards (Sports = primary visibility engine, then Cultural, Education, Commerce) with the activation sequence Sport → Culture → Education → Commerce.
6. **Flagship: Hawaii–Japan Surf Exchange** — feature block with circular athlete portraits (Carissa Moore, Kolohe Andino, Kei Kobayashi) + trans-Pacific arcs; Makinohara ⇄ Hawaii ⇄ San Clemente.
7. **Founder** — Jon Omori: gymnast (1984 & 1988 Trials) → 28 yrs banking (Barclays, Citigroup) → USOPC Japan Advisor; portrait + pull quote.
8. **Credentials / Press dossier** — document cards: USOPC letter & certificate (Adams/Kirwan), Bloomberg, Asahi/Shizuoka/Yomiuri.
9. **Trans-Pacific corridor map** — Japan ↔ Hawaii ↔ California, "→ LA 2028."
10. **Cultural Commerce teaser** — Makinohara green tea (Sencha thread), export/tourism activation.
11. **CTA band** — government & partnership inquiries (Navy), bilingual.
12. **Footer** — Pacific Navy, bilingual, Tokyo + Makinohara bases, networks, social.

> Page-specific deviations live in `design-system/pages/<page>.md` and override this file.

---

## 9. Tailwind + Next.js Implementation

### 9.1 Fonts via `next/font` (`app/layout.tsx`)
```tsx
import { Newsreader, Inter, Noto_Serif_JP, Noto_Sans_JP } from "next/font/google";

const newsreader = Newsreader({
  subsets: ["latin"], weight: ["400", "500", "600"],
  style: ["normal", "italic"], variable: "--font-display", display: "swap",
});
const inter = Inter({
  subsets: ["latin"], weight: ["400", "500", "600", "700"],
  variable: "--font-sans", display: "swap",
});
const notoSerifJP = Noto_Serif_JP({
  weight: ["400", "500", "600"], variable: "--font-display-jp",
  display: "swap", preload: false,
});
const notoSansJP = Noto_Sans_JP({
  weight: ["400", "500", "700"], variable: "--font-sans-jp",
  display: "swap", preload: false,
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"
      className={`${newsreader.variable} ${inter.variable} ${notoSerifJP.variable} ${notoSansJP.variable}`}>
      <body className="bg-cream text-ink font-sans antialiased">{children}</body>
    </html>
  );
}
```

### 9.2 `tailwind.config.ts` (theme extension)
```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F4F1EA",
        sand: "#FBF9F4",
        mist: "#ECF0EF",
        ink: "#17150F",
        charcoal: "#3A372F",
        stone: "#5F5A4E",
        whisper: "#C9C2B4",
        navy: { DEFAULT: "#15324B", deep: "#0E2438", soft: "#2C5572" },
        vermilion: { DEFAULT: "#C5462C", soft: "#E06B4E" },
        sencha: "#5C7349",
        brass: "#A98545",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "var(--font-sans-jp)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-display-jp)", "Georgia", "serif"],
      },
      borderRadius: {
        xs: "6px", sm: "10px", md: "14px", lg: "24px", xl: "40px", pill: "999px",
      },
      maxWidth: { content: "1200px", wide: "1320px" },
      boxShadow: {
        lift: "0 4px 24px rgba(17,21,11,0.05)",
        media: "0 18px 48px rgba(17,21,11,0.08)",
        feature: "0 30px 80px rgba(14,36,56,0.18)",
      },
      letterSpacing: { tightest: "-0.015em", eyebrow: "0.06em" },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
```

> **Tailwind v4 note:** if using v4, declare the same tokens in `@theme` inside `globals.css` (e.g. `--color-navy: #15324B; --radius-md: 14px;`) instead of `tailwind.config.ts`.

### 9.3 `globals.css` essentials
```css
:root { --measure: 68ch; }

html { scroll-behavior: smooth; }
body { background: #F4F1EA; color: #17150F; }

/* Japanese switches to Noto families automatically */
:lang(ja) { font-feature-settings: "palt" 1; letter-spacing: 0; }

/* Eyebrow label */
.eyebrow {
  font-family: var(--font-sans);
  font-size: 13px; font-weight: 700; line-height: 1;
  letter-spacing: 0.06em; text-transform: uppercase; color: #5F5A4E;
}
.eyebrow::before {
  content: ""; display: inline-block; width: 7px; height: 7px;
  border-radius: 999px; background: #C5462C; margin-right: 10px; vertical-align: middle;
}
:lang(ja) .eyebrow { text-transform: none; letter-spacing: 0.02em; }

/* Reading measure for credibility copy */
.prose-measure { max-width: var(--measure); }

/* Accessible focus ring */
:where(a, button, input, textarea, select, [tabindex]):focus-visible {
  outline: 3px solid #2C5572; outline-offset: 2px; border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

### 9.4 Next.js conventions
- **Rendering:** SSG for marketing pages; `export const revalidate = 3600` (ISR) for press/news that updates. Don't SSR static content.
- **Images:** `next/image` everywhere; `priority` only on the hero LCP image, lazy elsewhere. Provide width/height to avoid CLS. Cream-tinted blur placeholder.
- **Metadata:** per-route `metadata` + `opengraph-image.tsx` (bilingual OG). Add `alternates.languages` for EN/JA.
- **i18n:** route- or segment-based EN/JA; share one design system, swap copy + font family via `:lang`.
- **A11y:** semantic landmarks (`header/nav/main/footer`), skip link, one `h1` per page, labeled forms.

### 9.5 Component patterns (illustrative)
```tsx
// Primary Ink button
<button className="inline-flex items-center gap-2 rounded-md bg-ink px-7 py-3
  font-sans text-base font-semibold tracking-[-0.01em] text-cream
  shadow-none transition-colors duration-200 hover:bg-[#262218]
  focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-navy-soft cursor-pointer">
  Explore the Platform
</button>

// Diplomatic Navy button
<button className="rounded-md bg-navy px-7 py-3 font-sans text-base font-semibold
  text-white transition-colors duration-200 hover:bg-navy-soft cursor-pointer">
  Partner With Us
</button>

// Credential / dossier card
<article className="rounded-sm border border-ink/10 bg-white p-8 shadow-none">
  <span className="eyebrow">USOPC · 2021</span>
  <h3 className="mt-3 font-display text-2xl font-medium text-ink">
    Official Thank-You Letter
  </h3>
  <p className="mt-2 max-w-prose font-sans text-[15px] leading-relaxed text-stone">
    Signed by Rick Adams (Chief, Sport Performance &amp; NGB Services) and
    Finbarr Kirwan (Chief, Olympic Sport).
  </p>
</article>

// Stat block
<div className="text-center">
  <div className="font-display text-[56px] font-medium leading-none text-navy tnum">14 / 24</div>
  <p className="mt-2 font-sans text-sm text-stone">Team USA Host Towns secured &amp; managed</p>
</div>
```

---

## 10. Motion
- **Restrained, editorial.** Fade/translate-up on scroll (≤16px, 300–500ms, ease-out), staggered ≤80ms.
- Hover = **color/opacity/shadow only**, never scale that shifts layout.
- Trans-Pacific arcs may draw in once on scroll (path animation), then rest. Honor `prefers-reduced-motion` (no motion fallback).
- No autoplay carousels without controls; no parallax that harms readability.

---

## 11. Accessibility (government-grade)
- Target **WCAG 2.2 AA**, reach **AAA on body text** (this platform is public/government-facing — see generator style baseline).
- Body text ≥ 16px; contrast ≥ 4.5:1 (body) / 3:1 (large). Vermilion/brass: large or decorative only.
- Visible 3px focus ring on all interactive elements; full keyboard operability; logical tab order; skip-to-content link.
- Touch targets ≥ 44×44px.
- Color never the sole signal (pair with icon/label/underline).
- All images alt; all inputs labeled; respect `prefers-reduced-motion`.
- Bilingual: set correct `lang`, provide language switch, don't trap one language in images.

---

## 12. Do / Don't

**Do**
- Default backgrounds to Canvas Cream `#F4F1EA`; build rhythm Cream → Sand → Navy.
- Lead with proof: credential dossier cards, named signatories, dates, the 14/24 stat.
- Reserve Vermilion for eyebrow dots, arcs, and ≤1 highlight/CTA per viewport.
- Use Navy for trust/government/partnership CTAs and links.
- Keep the Sencha thread exclusively on the green-tea / cultural-commerce storyline.
- Set headlines & big stats in Newsreader; UI/body in Inter; Japanese in Noto.
- Mask athlete/partner imagery as perfect circles with satellite CTAs.
- Treat EN/日本語 parity and accessibility as launch blockers.

**Don't**
- Don't use pure white page backgrounds (breaks the warm editorial tone).
- Don't use AI purple/pink gradients, or any heavy gradient in core UI.
- Don't overuse Vermilion or fill large areas with Brass.
- Don't make buttons fully pill-shaped or extreme-radius — keep `md (14px)` for institutional credibility (pills are for nav/chips/portraits only).
- Don't uppercase anything larger than the 13px eyebrow; never uppercase Japanese.
- Don't fake or distort official seals/logos; use authentic assets.
- Don't use emoji as icons; use Lucide/Heroicons SVGs.
- Don't add gratuitous motion or layout-shifting hovers.

---

## 13. Anti-patterns (from ui-ux-pro-max — hard avoid)
- **Ornate design** — keep it editorial and restrained, not decorative.
- **Low contrast** — enforce the contrast floors in §11.
- **Gratuitous motion effects** — see §10.
- **AI purple/pink gradients** — banned; the palette is warm cream + Pacific Navy + restrained Vermilion/Sencha/Brass.

---

## 14. Agent Prompt Guide (quick reference)

**Colors**
- Background: "Canvas Cream `#F4F1EA` — warm putty paper, never white."
- Primary CTA: "Ink `#17150F` pill-rect (radius 14px), cream text."
- Diplomatic CTA / links: "Pacific Navy `#15324B`."
- Warm accent (sparing): "Hinomaru Vermilion `#C5462C` — eyebrow dots, trans-Pacific arcs, one highlight."
- Commerce thread: "Sencha Green `#5C7349`."
- Legacy accent (hairline): "Brass `#A98545`."
- Deep surface / footer: "Pacific Navy / Deep Pacific `#0E2438`, white text."

**Type**
- Headlines & stats: "Newsreader, weight 500, tight tracking."
- Body & UI: "Inter, 16px+ body."
- Japanese: "Noto Serif JP (display) / Noto Sans JP (UI)."

**Shape language**
- Buttons/cards: radius 14/10 (institutional). Hero media: 40px stadium. Portraits & satellite CTAs: full circle. Nav/chips/toggle: full pill.

**Example component prompts**
- "Build a credential dossier card: white bg, 10px radius, 1px `ink/10` border, 32px padding. Eyebrow (vermilion dot + uppercase 'USOPC · 2021'), Newsreader 26px title, Inter 15px `stone` body with signatories."
- "Create a Four-Pillar grid (4→2→1). Each card: white, 24px radius, eyebrow + Newsreader pillar name + 2-line description + arrow link. Give the Sports card a 1px vermilion top hairline (primary visibility engine)."
- "Design the hero: 40px stadium media frame, coastal Olympic photo with `navy-deep` 40% overlay, eyebrow '• OLYMPIC LEGACY IN ACTION', Newsreader H1, Ink primary + Navy diplomatic CTAs."
- "Build a circular athlete portrait (300px) for Carissa Moore with a 56px white satellite arrow CTA bottom-right and a thin vermilion trans-Pacific arc connecting to the next portrait."
- "Create the footer: Deep Pacific `#0E2438`, white, conversational bilingual Newsreader H2, 4-column links with uppercase muted headers, Tokyo + Makinohara base block, networks row, social SVGs."

**Iteration**
1. One component at a time. 2. Cite color names + hex. 3. Pair feel words (editorial, diplomatic, coastal) with measurements. 4. Default to Cream background. 5. When unsure on radius: 14 (buttons), 24 (cards), 40 (media), full (portraits/nav). 6. Lead with proof and bilingual parity.

---

*End of MASTER. Page overrides: `design-system/pages/<page>.md`.*
