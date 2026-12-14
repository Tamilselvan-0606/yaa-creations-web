# TCS (`https://www.tcs.com/`) — Home Screen Hero Section Specification

> **Source**: Live browser inspection via Chrome DevTools (`1905×855` desktop and `390×844` mobile viewports).  
> **Scope**: Above-the-fold home screen hero section, layout, computed styles, media player, interactions, and all motion/animation behavior.

---

## 1. Architecture & Layout Overview

- **Hero Type**: Single **full-bleed autoplaying video banner** (`100dvh`) positioned directly below a solid black top navigation bar (the navbar does **not** overlap the hero).
- **No Carousel / Slider**: There is no multi-slide HTML carousel, no pagination dots, no prev/next arrows, no slide counter, no progress bar, and no scroll-down indicator.
- **Root Wrapper**:
  - `div.hero-banner-container.new-variant.position-relative.header-padding.banner-with-video.pb-5`
  - Full viewport width (`1905px` on desktop; `390px` on mobile).
  - Height constrained via `.cmp-videowcag, .video-js.vjs-default-skin` to `height: 100dvh !important; max-height: 100dvh;` (also defines `.published_height { height: 100vh }` and `.h-100vh { height: 100vh }` in `clientlib-heroBanner.min.*.css`).
  - Top/bottom spacing classes: `.header-padding` (`padding-top: 1.875rem !important` at `> 1199px`, `1.25rem !important` at `<= 1199px`) and `.pb-5`.
- **Inner Container (`#main-content`)**:
  - `div#main-content` (`role="main"`, `.hero-banner-inner-container.container.px-0.h-100.d-flex`)
  - `display: flex; flex-direction: row; z-index: 3; padding-left: 0px; padding-right: 0px;`
  - Desktop (`1905px` viewport): `max-width: 74%` (`1409.69px`), horizontally centered (`margin-left: 247.656px; margin-right: 247.656px;`).
  - Computed height is `0px` because its children are `position: absolute` (`.new-hero-banner.tcs-primary-btn` and `.visually-hidden`).
- **Header Relationship (Context)**:
  - `nav.navbar.navbar-expand-lg.position-relative.py-0` sits above the hero in a solid black bar (`height: 101.078px`, `padding: 0px 56.16px` on desktop; `:root` defines `--header-offset: 6.125rem`).
  - Desktop nav items: TCS logo, 6 dropdown items (`What we do`, `Who we are`, `Insights`, `Careers`, `Newsroom`, `Investors`), Search button, `Global (En)`, `Contact us`, and TATA logo.
  - Mobile (`390×844`) nav collapses into a black bar with Search icon (left), TCS logo (center), and TATA logo (right).

---

## 2. Root Typography Scaling (`rem` System)

- At `@media only screen and (min-width: 1199px)` (`clientlib-common.min.*.css`), `html` sets **`font-size: 1.17vw`** (`22.464px` at `1905px`–`1920px`), scaling every `rem`-based measurement proportionally on desktop.
- Below `1199px`, root `font-size` falls back to `16px`.

---

## 3. Content Elements & Copy

### Visible HTML Elements Inside Hero
1. **Primary CTA Button (`a.new-hero-banner.tcs-primary-btn.position-absolute`)**
   - **Label**: `Learn more`
   - **Accessible Role**: `button`
   - **Destination**: `https://www.tcs.com/what-we-do/infrastructure-to-intelligence`
   - **Desktop Position**: `position: absolute; bottom: 0; left: 13%;` plus inline `margin-left: 400px !important;` (observed rect: `top: 675.312px; left: 247.641px; width: 226.5px; height: 78.6094px;`).
   - **Observed Mobile (`390×844`) Layout Bug**: Responsive CSS adjusts `left` (`20%` `<=820px`, `15%` `<=769px`, `27%` `<=500px`/`<=431px`, `30%` `<=415px`/`<=391px`), **but** the inline `margin-left: 400px !important;` overrides alignment and pushes the CTA off-screen to the right (`117px + 400px = 517px` on a `390px` viewport).

2. **Video Play/Pause Control (`button.vjs-play-control.vjs-control.vjs-button`)**
   - **Location**: Bottom-left corner (`left: 0px`, `bottom: 0.75rem`).
   - **Accessible Label**:
     - Playing state (`vjs-playing`): `Pause five-pillars-video-dotcom-sep2026`
     - Paused state (`vjs-paused`): `Play five-pillars-video-dotcom-sep2026`
   - Contains `<span aria-live="polite">` for screen-reader state updates.

### Screen-Reader-Only Copy (`span.visually-hidden`)
- No visible `<h1>`, eyebrow, or subheadline HTML text is rendered above the video.
- Screen-reader text (`1px × 1px`, `clip: rect(0px, 0px, 0px, 0px)`):
  > *"A banner video is playing. The video displays the following text: “The only constant in life is change”, Heraclitus. To thrive, change is what we must become. We adapt ourselves to keep pace with the rhythms of reality. Because to survive we must evolve. But to thrive, we must adapt. Perpetually. To be agile, innovative, resilient, leading to a new reality of adapting, perpetually. The Perpetually Adaptive Enterprise."*
  *(Note: The `.visually-hidden` text references the "Perpetually Adaptive Enterprise" copy while the active video asset is `five-pillars-video-dotcom-sep2026`.)*

### Motion-Graphic Copy Baked Into Video (`five-pillars-video-dotcom-sep2026`)
Observed across frames during playback:
- `"5 Pillars of our transformation"` (orange `"5"` graphic with stacked rounded cards along a blue/gold wireframe wave showing `"Future-ready talent model"`, `"Making AI real"`, etc.)
- `"5 Layer enterprise tech stack"` (orange `"5"` graphic on dark blue background)
- `"We will be the world’s largest AI-led tech services company"` (centered white text over blue wireframe skyscrapers)
- `"Models and data"` (centered white text above a 3D layered microchip graphic and blue/gold wave lines)

---

## 4. Visual Design Tokens & Computed Styles

### Colors & Backgrounds
| Element | Property | Value |
| --- | --- | --- |
| Hero Video Container (`#vjs_video_3`) | `background-color` | `#000000` (`rgb(0, 0, 0)`) |
| `<video>` Element | `background-color` | `transparent` (`rgba(0, 0, 0, 0)`) |
| DOM Gradient Overlay | — | None in DOM (dark blue backdrop & gradients are baked into the video stream) |
| CTA Button (`Learn more`) | `background-color` | `#2469bc` (`rgb(36, 105, 188)`) |
| CTA Button (Hover / Focus) | `background` | `#005b9c` (`rgb(0, 91, 156)`) |
| CTA Button (Focus Visible) | `outline` / `outline-offset` | `0.09375rem solid #007dc5` / `0.125rem` |
| CTA Text | `color` | `#ffffff` (`rgb(255, 255, 255)`) |
| Play/Pause Control | `background-color` / `color` | `#000000` / `#ffffff` |

### Typography & Sizing (Desktop `1905×855`, `1rem = 22.464px` vs Mobile `390×844`, `1rem = 16px`)

#### CTA Button (`a.new-hero-banner.tcs-primary-btn`)
- **Font Family**: `Basis-regular` (`BasisGrotesque-Regular-Pro.woff`)
- **Font Weight**: `400`
- **Border Radius**: `6.25rem` pill (`140.4px` desktop / `100px` mobile)
- **Desktop Computed**:
  - `font-size`: `1.125rem` (`25.272px`)
  - `line-height`: `160%` (`40.4352px`)
  - `letter-spacing`: `0.03125rem` (`0.702px`)
  - `padding`: `0.75rem 2rem` (`16.848px 44.928px`)
  - `height` / `max-height`: `3.5rem` (`78.6094px` / `78.624px`), `width`: `226.5px`
- **Mobile Computed (`<= 599px`)**:
  - `font-size`: `1.125rem` (`18px`)
  - `line-height`: `180%` (`32.4px`)
  - `letter-spacing`: `0.03125rem` (`0.5px`)
  - `padding`: `0.5rem 2rem` (`8px 32px`)
  - `height`: `3rem` (`48px`) (and `3.25rem` at `<= 1199px`)

#### Play/Pause Button (`button.vjs-play-control`)
- **Font Family**: `Basis-bold` (`BasisGrotesque-Bold-Pro.woff2`), `font-weight: 400`
- **Position**: `left: 0px; bottom: 0.75rem; z-index: 2;`
- **Desktop Computed**: `77.2188px × 77.2188px` (`3.4375rem`), `border-radius: 5.616px` (`0.25rem`), `bottom: 16.848px`
- **Mobile Computed**: `55px × 55px` (`3.4375rem`), `border-radius: 4px` (`0.25rem`), `bottom: 12px`

---

## 5. Video Player & Streaming Specs

- **Player Stack**: Adobe Dynamic Media / Scene7 Video.js (`div#vjs_video_3.video-js.vjs-fluid.vjs-default-skin`, `video#vjs_video_3_html5_api.vjs-tech`)
- **Manifest**: MPEG-DASH adaptive stream (`five-pillars-video-dotcom-sep2026-AVS.mpd`)
  - **Duration**: `57.933s` (`PT57.933S`), `30.0` fps, looping
  - **16:9 Bitrate Ladder**: `640×360` (`730kbps`), `960×540` (`2000kbps`), `1280×720` (`3000kbps`) + `96kbps` AAC audio
- **Video Sizing & Crop**:
  - `object-fit: cover !important; width: 100% !important; height: 100% !important; position: static;`
  - CSS `!important` overrides Video.js inline `object-fit: contain`, ensuring edge-to-edge fill (`1905×855` desktop; `596×844` clipped to `390×844` mobile).

---

## 6. Animations, Transitions & Motion Behavior

### 1. Background Motion-Graphic Video Animation (Autoplay + Loop)
- **Playback**: Autoplays immediately on page load and loops across the `57.933s` timeline (`30fps`).
- **Visual Motion Inside Video**:
  - Sweeping blue and gold glowing wireframe wave lines flowing across a deep navy/black backdrop.
  - 3D stacked rounded transformation cards and an orange `"5"` hero numeral.
  - Animated wireframe skyscrapers / architectural grid scenes.
  - Rotating/layered 3D microchip visual behind `"Models and data"`.
  - Smooth scene cuts and kinetic typography fade-ins/transitions between statements.

### 2. Primary CTA Button Hover & Focus Transition
- **Base CSS**:
  ```css
  transition: all 0.5s ease;
  ```
- **Hover / Focus State** (`.tcs-primary-btn:hover, .tcs-primary-btn:focus`):
  - Smoothly interpolates `background-color` over **`500ms` (`ease`)** from `#2469bc` (`rgb(36, 105, 188)`) to `#005b9c` (`rgb(0, 91, 156)`).
  - Keeps text `#ffffff`, `text-decoration: none`, and `box-shadow: none`.
- **Keyboard Focus-Visible Ring**:
  - `outline: 0.09375rem solid #007dc5; outline-offset: 0.125rem;`

### 3. Play/Pause Toggle Interaction
- **Transition**: `transition: none;` (`0s` — instant icon and state swap, no fade/scale animation).
- **Behavior**:
  - Clicking toggles video playback immediately and swaps icon between pause bars (`||`) and play triangle (`▶`).
  - Updates `aria-label` and `span[aria-live="polite"]` between `Pause ...` and `Play ...`.
  - Control bar remains interactive even when Video.js marks the user idle via `.video-js.vjs-has-started.vjs-user-inactive.vjs-playing .vjs-control-bar { pointer-events: auto !important; }`.

### 4. Buffering / Loading Spinner
- During initial stream load or loop-seek buffering, Video.js displays a centered circular loading spinner over `#000000` (`"Video Player for five-pillars-video-dotcom-sep2026 is loading."`).

### 5. Absent Animations (Explicitly Confirmed Not Used)
- No DOM text entrance/stagger animations (because hero headlines live inside the video stream, not visible HTML).
- No slide-change fade/translate animations (single video, not a carousel).
- No progress bar fill animation.
- No bouncing/pulsing scroll-down chevron.

---

## 7. Next.js / Tailwind Rebuild Blueprint (Derived from Observed Spec)

If recreating this hero pattern in the Next.js App Router project while fixing the observed mobile CTA overflow bug:

1. **Container**: Full-bleed `<section className="relative w-full h-[100dvh] overflow-hidden bg-black">`.
2. **Background Video**: `<video autoPlay muted loop playsInline className="h-full w-full object-cover" />` (plus optional poster/fallback).
3. **Interactive Overlay Layer**: Centered container (`max-w-[74%] mx-auto` on wide desktop, `px-6` on mobile) holding the `Learn more` `<Link>` CTA cleanly positioned at the bottom-left on mobile (`left-6 bottom-12` or flex-aligned) instead of a fixed `margin-left: 400px` override.
4. **CTA Styling**: Pill shape (`rounded-full`), `#2469bc` background transitioning to `#005b9c` with `transition-colors duration-500 ease-in-out`, and `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#007dc5]`.
5. **Accessibility Controls**:
   - Bottom-left Play/Pause `<button>` (`bg-black text-white rounded w-14 h-14` / `55px` mobile, scaling up on desktop) that toggles `videoRef.current.pause()` / `.play()`, updates `aria-label` + `aria-pressed`, and respects `prefers-reduced-motion`.
   - `sr-only` (`visually-hidden`) descriptive summary for screen readers matching the video's actual content.
