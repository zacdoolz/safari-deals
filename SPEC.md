# Safari Deals — Mobile-First Web App Specification

> **Scope & Branding**: Mobile-first web application (`430×932` reference viewport, `max-width: 430px`) called **Safari Deals**, built with Vite + React + Vanilla CSS + Leaflet + local [`data/lodges.json`](data/lodges.json). Visual language strictly matches [`design/reference.png`](design/reference.png) (corner radii, frosted glass, floating bottom nav, big full-bleed rounded cards, light grey page background) using **Navy (`#13294B`)** for selected pills and primary buttons. Placeholder content and original branding only — no third-party logos, scraping, or external network requests.

---

## S1 — Top Bar
- **Layout**: Flex row spanning viewport width with `16px` outer horizontal padding (`padding: 12px 16px 0`) and `10px` gaps.
- **Left Avatar**: `40×40px` circular button (`#0E1624` dark background, crisp geometric navy-blue `#2B7DE9` compass/safari monogram emblem). Tapping opens the Account sheet (`S10`).
- **Center Search Pill**: Flexible-width `44px`-tall capsule (`border-radius: 999px`, `#F8F8F8` fill, `1px solid #DCDCDC`, subtle soft shadow), `magnifyingglass` SVG (`16px`, `#5E5E5E`), placeholder `"Search"` (`15px`, `#6E6E6E`). Typing filters `S5` deals live by lodge name or region.
- **Right Bell Button**: `42×42px` circular button (`#F9F9F9` fill, `1px solid #DCDCDC`, subtle shadow), `#111111` bell SVG with a `7×7px` solid `#D82A10` red notification dot anchored at top-right of the bell icon.

---

## S2 — Horizontal Pill Tabs
- **Placement**: `8px` below Top Bar; `16px` horizontal padding; `8px` gap; horizontal scrollable row (`overflow-x: auto`, hidden scrollbar).
- **Tabs** (exact order):
  1. `This month's deals` (selected by default — `#13294B` navy capsule fill, `#FFFFFF` text, `38px` height, `16px` horizontal padding, `14px` weight `600`).
  2. `Ending soon`
  3. `Following`
  4. `Saved`
- **Behavior**: Unselected tabs sit on subtle clean `#FFFFFF` pills (`1px solid #E2E2E4`) or clean pills transitioning cleanly to `#13294B` navy when selected; tapping a tab filters the `S5` deal list live.

---

## S3 — Your Bookings Carousel
- **Placement**: `14px` below Pill Tabs; `16px` horizontal padding; `10px` inter-card gap; horizontal scroll carousel so the second card peeks visibly from the right edge (`~54px` peek at `430px` viewport).
- **Card 1 — Active Booking Map Card**:
  - Dimensions: `336px` wide (`calc(100vw - 94px)` max `338px`), `168px` tall, `24px` border-radius, `1px solid #E4E6E8` border, soft card shadow.
  - **Map Background**: Pastel SVG map matching [`design/reference.png`](design/reference.png) (`#BCE6FD` / `#62C6FA` water, `#EBF5FA` / `#D7EFFB` landmass, `#C8EDB8` reserve greens, subtle `#FFFFFF` roads, muted `#56616A` `"Kruger Gate"` / `"Greater Kruger"` label).
  - **Header**: `"Your bookings"` (`18px` bold `#111111`) on left + `28×28px` white circular chevron button (`#FFFFFF`, soft shadow) on right.
  - **Frosted Inner Card**: Inset `10px` from sides/bottom, `18px` radius, `background: rgba(242, 246, 245, 0.78)`, `backdrop-filter: blur(16px)`, `1px solid rgba(255,255,255,0.85)`:
    - Left: lodge name (e.g. `Marula Ridge Lodge`, `13px` `#6E6E73`) + dynamic status (`Waiting for lodge confirmation` when pending, or `Confirmed · Ready for check-in`, `15px` semibold `#111111`).
    - Right: `38×38px` rounded-`10px` lodge thumbnail + `38×38px` `#EAECEE` rounded-`10px` parcel/check tile.
    - Bottom progress row: terracotta `#9E312B` lodge/parcel mark (`18×18px`) + `8px`-tall `#E1ECEF` capsule track with reactive fill (`24%` when pending, `100%` `#13294B` when confirmed via `S9`).
- **Card 2 — Peeking Booking Summary Card**:
  - `250px` wide, `168px` tall, `#FFFFFF`, `24px` radius, `1px solid #E4E6E8` border; overlapping merchant monogram + count badge (`2`), lodge name, `"Subtotal: R3 200"`, and bottom `#F0F0F2` capsule bar.

---

## S4 — Plan Your Trip (Collapsible Folder Card)
- **Placement**: `12px` below `S3`, `16px` horizontal screen margin, `24px` border-radius, `#FFFFFF` fill, `1px solid #E4E6E8`, soft shadow.
- **Collapsed State** (default):
  - Header row showing folder icon + `"Plan your trip"` (`16px` semibold `#111111`), chevron indicator, and a clean one-line dynamic summary below/inline (default: `"SA resident · All regions · 2 guests"`).
- **Expanded State** (tapped open):
  - **Residency Toggle**: Segmented pill (`SA resident` | `International`, selected `#13294B` navy with white text). Note directly underneath:
    - SA resident: `"Showing South African rates. You may need to show an SA ID at check-in."`
    - International: `"Showing international visitor rates."`
  - **Region / Park Chips** (single select): `All regions`, `Greater Kruger`, `Madikwe`, `Pilanesberg`, `Cape Town` (selected chip `#13294B` navy).
  - **Guests Stepper**: `−` button, numeric value (default `2`), `+` button (`1`–`10`).
  - **Check-in & Check-out Date Pickers**: Styled `input[type="date"]` fields side-by-side (`2027-01-15` to `2027-01-18` default).
  - **Budget pppn Selector**: Clean pill chips / select (default `"Any budget"`, options `"Any budget"`, `"Under R2 500"`, `"Under R3 500"`, `"Under R5 000"`, `"R5 000+"`).
  - **Search Button**: Full-width `#13294B` navy capsule (`height: 44px`, white `15px` semibold `"Search"`). Tapping collapses or scrolls smoothly into `S5` and sets `S5` mode to `"Results"`.

---

## S5 — Deals Section (`Featured deals` / `Results`)
- **Placement**: `16px` below `S4`, `16px` horizontal header padding.
- **Header Row**:
  - Left: `"Featured deals"` before trip search (changes to `"Results"` after `S4` Search or `S8` category tile tap) + subtle deal count pill (`18px` bold `#111111`).
  - Right: `List | Map` segmented capsule toggle (`#EBEBED` track, active segment `#13294B` navy with `#FFFFFF` text).
- **Filtering**:
  - Before search: filtered by `S2` active pill tab + `S1` search input.
  - After Search / Category tap: filtered by `S4` region, budget (evaluated against active SA/International rate), `S2` active tab, `S1` search input, and any selected `S8` category.
- **List Mode**: Vertical stack (`gap: 16px`) of full-bleed `S6` Lodge deal cards with `16px` outer horizontal margin.
- **Map Mode**: Embedded **Leaflet** map (`height: 420px`, `border-radius: 28px`, `16px` horizontal margin) using crisp local canvas map tiles (zero external tile failures) centered over South Africa with interactive `#13294B` navy price-pin markers per filtered lodge and a frosted floating bottom preview card on marker tap.

---

## S6 — Lodge Deal Card (List View)
- **Container**: Full-bleed rounded card (`32px` border-radius, `16px` outer horizontal margins), rotating 10-color high-contrast palette (`#AE37AE`, `#1D4D4F`, `#8C3B2B`, `#2C3E6B`, `#3E5C3A`, `#7A2848`, `#264B5E`, `#6A4128`, `#4A356B`, `#1F5B48`), crisp `#FFFFFF` typography, subtle save/follow icon pills in top-right corner, generous internal padding (`22px`).
- **Contents strictly in order**:
  1. **Lodge name** (`22px` bold white, e.g., `Marula Ridge Lodge`)
  2. **Region** (`14px` medium white @ 90%, e.g., `Greater Kruger`)
  3. **Urgency** (`Ends in 2 days`, crisp pill/line `13px` semibold)
  4. **Real price pppn** — first & large (`30px` extrabold white, e.g., `R3 200` + `pppn` `14px`; switches to international rate e.g. `R5 400` when `International` is active)
  5. **Original price struck through + discount badge** (`R4 600` line-through `15px` @ 78% + `"30% off"` rounded badge)
  6. **Stay window** (`Stay 10 Jan – 31 Mar 2027`)
  7. **Min nights** (`Min 2 nights`)
  8. **Booking window** (`Book within 30 days`)
  9. **Residency note** (`SA ID required` — shown when `SA resident`; hidden when `International`)
  10. **Freshness** (`Updated today`)
  11. **Two action buttons**:
      - `"Check availability"` (white or crisp `#13294B` navy contrast button — creates a `Pending` enquiry in the shared store and confirms creation with feedback)
      - `"WhatsApp"` (translucent frosted white outline button opening a placeholder `https://wa.me/...` enquiry link)
- **Mock Dataset (`data/lodges.json`)**: `Marula Ridge Lodge` (Greater Kruger, `R3 200` pppn, was `R4 600`, `30% off`) plus **9 additional mock lodges** (10 total) across `Greater Kruger`, `Madikwe`, `Pilanesberg`, and `Cape Town`.

---

## S7 — Floating Bottom Navigation Bar
- **Placement**: Fixed centered overlay at bottom (`bottom: 16px`, `max-width: 430px`), `display: flex`, `gap: 14px`, floating cleanly over page cards.
- **Frosted Pill**:
  - `height: 56px`, `border-radius: 999px`, `padding: 0 8px`, `background: rgba(255, 255, 255, 0.72)`, `backdrop-filter: blur(22px) saturate(160%)`, `1px solid rgba(255, 255, 255, 0.75)`, shadow `0 8px 24px rgba(0, 0, 0, 0.14)`.
  - **3 Icons**: `Home`, `Search`, `Calendar`. Active tab gets a crisp subtle capsule highlight (`rgba(19, 41, 75, 0.10)`) and `#13294B` navy icon/label; inactive icons use `#524B54`.
- **Separate Round Right Button**:
  - `56×56px` circle, `#13294B` navy fill, subtle navy-tinted shadow `0 6px 18px rgba(19, 41, 75, 0.32)`, showing a crisp calendar/enquiry icon or badge + **live pending enquiry count** (`pendingEnquiriesCount`). Tapping navigates straight to `Calendar` (`S9`).

---

## S8 — Search Page (Editorial & Categories)
- **Top Bar**: Reuses `S1` Top bar (avatar opens `S10`, search pill syncs query).
- **Featured Story Hero Card**: `32px` radius, full-width (`16px` margin), high-res safari photography (`public/images/safari_hero.jpg`), dark gradient scrim, editorial kicker + headline + quick CTA.
- **Story Cards**: 3 editorial cards (`24px` radius, crisp imagery `lodge_kruger.jpg`, `story_madikwe.jpg`, `story_cape.jpg`, title & reading subtitle).
- **Browse by Category Grid**: `"Browse by category"` `18px` bold heading + 2-column grid of rounded (`20px`) category tiles:
  - `Big Five`, `Family friendly`, `Romantic`, `Last minute`, `Budget`, `Luxury`
  - Tapping any tile sets the active category filter, switches to `Home`, and opens `S5` in `"Results"` mode filtered by that category.

---

## S9 — Calendar Page & Pending Enquiries
- **Month Calendar**:
  - Clean `24px`-radius white card showing month header (`January 2027` default, prev/next month controls) and 7-column Mon–Sun calendar grid.
  - **Confirmed Stays**: Any calendar day falling within a `Confirmed` enquiry displays a `#13294B` navy highlight tint + crisp checkmark tick badge (`✓`).
- **Pending Enquiries List** (directly below calendar):
  - Section header `"Pending enquiries"` + count.
  - Each row card (`20px` radius, `#FFFFFF`, `1px solid #E4E6E8`) shows:
    - Lodge name (`15px` semibold)
    - Dates (`14 Jan – 17 Jan 2027`) & guest count (`2 guests`)
    - Status badge (`Pending` warm amber pill or `Confirmed` emerald/navy pill)
    - `"Quick confirm"` `#13294B` navy pill button (shown for `Pending` rows)
  - **Shared Store Reactivity**: Tapping `"Quick confirm"` immediately updates the row to `Confirmed`, places checkmark ticks on those dates in the calendar, updates the `S7` right round button pending count, and updates the `S3` active booking progress bar & status simultaneously. Tapping `"Check availability"` in `S6` creates a new `Pending` enquiry in the same store.

---

## S10 — Account Sheet
- **Trigger**: Tapping the `S1` left circular avatar opens a clean bottom-sheet / modal drawer (`28px` top radius, `#F5F5F5` canvas, backdrop scrim, close button).
- **Root List Rows** (`16px` radius white grouped card):
  1. `Saved` (with saved lodge count)
  2. `Lodges following` (with followed count)
  3. `Recently viewed` (with recently viewed count)
  4. `Previous stays`
  5. `Payment methods`
- **Sub-screens**: Tapping any row pushes/transitions inside the sheet to a simple placeholder screen with a `"Back"` header button and relevant list items or empty/placeholder content.

---

## S11 — Measured Style Tokens (Reference: `design/reference.png`, `471×1024px`)
| Token | Measured Value |
| --- | --- |
| Reference viewport | `430 × 932 px` mobile frame (reference `471×1024 px` @ `0.460` ratio) |
| Page background gradient | `#FCFCFC` (top bar) → `#F5F5F5` (canvas) |
| Screen horizontal margin | `16px` |
| Primary Navy Accent (`S2`, `S4`, `S5`, `S7`, `S9`) | `#13294B` (hover/deep `#0D1E38`, soft tint `rgba(19, 41, 75, 0.10)`) |
| Bell notification red dot (`S1`) | `#D82A10` (`7×7px`) |
| Avatar / Search pill / Bell size (`S1`) | `40px` / `44px` height / `42px` |
| Search pill fill / border (`S1`) | `#F8F8F8` / `1px solid #DCDCDC` |
| Bookings card radius / height (`S3`) | `24px` / `168px` (carousel gap `10px`) |
| Bookings frosted inner card (`S3`) | `18px` radius, `rgba(242, 246, 245, 0.78)`, `blur(16px)` |
| Bookings map palette (`S3`) | Water `#BCE6FD`–`#62C6FA`, Land `#EBF5FA`–`#D7EFFB`, Park `#C8EDB8` |
| Bookings parcel mark / track (`S3`) | `#9E312B` / `#E1ECEF` (`8px` height) |
| Folder & calendar card radius (`S4`, `S9`) | `24px` (`#FFFFFF`, `1px solid #E4E6E8`) |
| Lodge deal & hero card radius (`S6`, `S8`) | `32px` |
| Rotating lodge palette (`S6`) | `#AE37AE`, `#1D4D4F`, `#8C3B2B`, `#2C3E6B`, `#3E5C3A`, `#7A2848`, `#264B5E`, `#6A4128`, `#4A356B`, `#1F5B48` |
| Category tile radius (`S8`) | `20px` |
| Floating bottom nav pill / right button (`S7`) | `56px` height / `56×56px`, `14px` gap, `rgba(255,255,255,0.72)` + `blur(22px)` |
| Typography (`Inter` / SF system stack) | Display Price `30px` 800, Lodge Title `22px` 700, Section Header `18px` 700, Card Title `16px` 600, Body/Tabs `14–15px` 500–600, Captions `12–13px` 400–500 |
