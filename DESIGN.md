# DESIGN.md — КультГуру (rsd-bonus.ru Redesign Prototype)

## 1. Product Direction & Strategy
- **Brand:** КультГуру (`ТЕАТР · БАЛЕТ · ЛЕКЦИИ · ЭКСКУРСИИ`) — Санкт-Петербург.
- **Legal / Trust Anchor:** ИП Шалякина Анна Евгеньевна (ИНН 782000473804, ОГРНИП 323784700344140) при поддержке Фонда «Сфера будущего».
- **Dual-Audience Architecture (Polina's core brief):**
  1. **Социальная программа / Клуб «КультГуру»** (аудитория 45+, семьи, пенсионеры, студенты, льготные категории): льготные билеты и купоны в 25 театров СПб (ТЮЗ, Театр на Литейном, Балтийский дом, Театр Акимова, Филармония и др.) от 30 ₽ до 600 ₽.
  2. **Премиум-коллекция и Лекторий** (аудитория с чеком 3 000 – 50 000+ ₽): авторские лекции-беседы о балете и музыке («Пролог», циклы с Александром Сергеевым), VIP-ложи и партер в Мариинский, Михайловский и Александринский театры, камерные экскурсии.
- **Key UX Problem Solved vs Current `rsd-bonus.ru`:**
  - Eliminates the hostile HTTP 404 login wall: guests browse the full afisha, dates, venues, and prices openly; club-only discounts invite registration via a clean modal rather than blocking the page.
  - Combines **Pryamaya.ru's** editorial refinement (date strip calendar, clean cards, inline/modal ticket configurator with "Для себя / В подарок" & promo code) with **Sp-zp.ru's** clarity and trust for 45+ users (large readable type, visible phone `8 800 511-97-27`, working hours, live seat count, clear 3-step club onboarding).

## 2. Visual System (Reference-Locked)
- **Aesthetic:** Imperial St. Petersburg Editorial — warm alabaster paper canvas, deep ink typography, theater velvet crimson primary accent, brushed antique gold reserved strictly for VIP / Ballet 50 000+ ₽ tier.
- **Color Tokens:**
  - `--bg-canvas`: `#FAF8F5` (warm museum paper)
  - `--bg-surface`: `#FFFFFF` (cards, modals)
  - `--bg-subtle`: `#F2EFE9` (filter bars, date strip, soft callouts)
  - `--bg-dark`: `#141216` (VIP Ballet showcase & footer — velvet charcoal)
  - `--ink-primary`: `#18161A` (headings, high-contrast body)
  - `--ink-secondary`: `#57535E` (metadata, descriptions)
  - `--ink-muted`: `#847E8C` (disabled dates, captions)
  - `--accent-crimson`: `#9E1B32` (primary CTA, active tabs, brand signature — inspired by Pryamaya's crimson refined to Petersburg theater velvet)
  - `--accent-crimson-hover`: `#7D1426`
  - `--accent-gold`: `#C59B4E` (VIP Ballet 50 000+ ₽ badges & borders ONLY)
  - `--accent-emerald`: `#1F7A5A` (available seats, club discount badge, confirmed state)
  - `--border-hairline`: `rgba(24, 22, 26, 0.10)`
- **Typography:**
  - Display / Editorial Serif: `Cormorant Garamond` (600, 700, italic) — Russian Cyrillic support, classic Petersburg theater poster elegance.
  - UI / Body Sans: `Inter` (400, 500, 600, 700) — ultra-legible for 45+ audience, crisp tabular numerals (`font-variant-numeric: tabular-nums`) for dates and prices.
- **Radius & Elevation:**
  - Cards: `18px`, Buttons/Pills: `999px` (primary CTAs) / `12px` (inputs), Modals: `24px`.
  - Soft diffused shadows (`0 12px 32px rgba(24, 22, 26, 0.06)`), crisp `1px` borders.
- **Motion Principles (inspired by DesignBookmark Motion & Landing Page Design Skill):**
  - Scroll-triggered staggered reveals (`IntersectionObserver`, `prefers-reduced-motion` respected).
  - Smooth modal transitions (backdrop blur + subtle scale `0.97 -> 1`).
  - Interactive calendar date pill glide, live cart badge pulse, ticket configurator "Для себя / В подарок" segmented switch.

## 3. Interactive Prototype Scope (All Modals & Flows Working)
1. **Header:** Logo, 4 clear nav links (`Афиша`, `Театры СПб`, `Балет VIP`, `Лекторий`, `О клубе`), phone `8 800 511-97-27`, Demo Role Switcher (`Гость` / `Участник клуба`), Login/Cabinet modal trigger, Cart drawer trigger with live badge.
2. **Hero:** Split editorial banner (crimson/dark velvet typography + bespoke St. Petersburg theater artwork) with quick CTAs (`Выбрать билеты`, `Вступить в клуб`) + Trust Strip (25 театров СПб, Фонд «Сфера будущего», 16 000+ выданных билетов, 0 комиссий скрытых).
3. **Interactive Afisha (Pryamaya.ru + Sp-zp.ru synthesis):**
   - Horizontal scrollable December date strip (weekends highlighted, click to filter).
   - Category tabs (`Все события`, `Театр (Клуб)`, `Балет VIP 50 000+`, `Лекции и Музиторий`, `Экскурсии`) + Venue dropdown + Live Search.
   - Rich Event Cards showing image, badges, venue, date/time, remaining seats, dual price (standard vs club price), and action buttons (`Выбрать билет`, `Подробнее`).
4. **Popup Modals (100% functional, no dead links):**
   - **Event & Ticket Configurator Modal:** Full description, venue address, duration, age, `Для себя / В подарок` toggle, seat tier selector (Балкон / Бельэтаж / Партер / VIP-ложа), quantity stepper, promo code (`GURU10`), live price calculation, Add to Cart / Instant Demo Checkout.
   - **Cart & Demo Checkout Drawer/Modal:** Item list, remove/qty controls, payment method selector (Банковская карта, СБП QR-код, Яндекс Сплит — Robokassa demo), buyer form with validation, simulated instant confirmation screen with downloadable/printable demo e-ticket preview (no real payment).
   - **Club Registration Modal (Ultimate Member fields):** 3-step explainer + form (`Телефон +7`, `ФИО`, `E-mail`, `Статус льготы`: Гражданин РФ / Пенсионер / Многодетный / Студент / Военнослужащий / Инвалид) → instantly switches prototype into "Участник клуба" mode!
   - **Login & Member Cabinet Modal:** Active membership status, demo issued coupons/tickets, benefit category, logout.
   - **VIP Concierge Modal (50 000+ ₽ Ballet & Boxes):** Dedicated dark-velvet & gold popup for booking Mariinsky/Mikhailovsky imperial boxes, private lectures, and corporate requests.
   - **25 St. Petersburg Theaters Directory:** Interactive clickable grid of real venues from `rsd-bonus.ru` filtering the afisha or opening venue details.
   - **FAQ & Club Rules Accordion + Support Chat Widget** (Telegram / VK / callback request popup).
