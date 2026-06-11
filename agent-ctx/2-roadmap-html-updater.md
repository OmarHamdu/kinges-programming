# Task 2 - roadmap.html Updater

## Task
Make 3 major changes to `/home/z/my-project/public/roadmap.html`:
1. Change timeline layout from zigzag to vertical stack (RTL)
2. Densify ALL fieldsData with comprehensive framework tags
3. Add 4 new fields (16-19)

## Work Completed

### Change 1: Timeline Layout — Zigzag → Vertical Stack (RTL)
- Removed zigzag responsive media queries (nth-child odd/even, row-reverse)
- Timeline line positioned at `right: 23px` on ALL screen sizes
- Replaced separate mobile/desktop timeline line divs with single `#timeline-line`
- `.timeline-step` uses `display: flex; align-items: flex-start; gap: 24px` — node on right, card on left
- Removed `updateTimelineLine()` JS function and resize listener
- Fixed `::after` and `::before` pseudo-element positioning for RTL

### Change 2: Always-Expanded Cards — Removed Accordion
- `.topics-container` now has `max-height: none; opacity: 1; margin-top: 16px;`
- Removed `.step-card.expanded .topics-container` CSS rule
- Removed `.expand-icon` CSS rules and chevron-down icon
- Removed `onclick="this.classList.toggle('expanded')"` from step-card
- Removed `cursor: pointer` from `.step-card`
- Removed expand/collapse event listener from post-render setup

### Change 3: Densified ALL 19 Fields
- All 15 existing fields updated with 6-8 comprehensive framework tags per step
- All topics match specification exactly (Tailwind CSS, TypeScript, NestJS, LangChain, etc.)

### Change 4: Added 4 New Fields (IDs 16-19)
- Field 16: تحرير الفيديو والمونتاج (faVideo, neonRed, 6 steps)
- Field 17: صناعة الفيديوهات القصيرة (faClapperboard, neonPink, 6 steps)
- Field 18: التصميم الجرافيكي والبراندينج (faPenNib, neonYellow, 6 steps)
- Field 19: التسويق الرقمي (faBullhorn, neonOrange, 6 steps)

### Change 5: Updated iconMap
- Added: faVideo, faClapperboard, faPenNib, faBullhorn

## Verification
- All field IDs 1-19 return HTTP 200
- No onclick, expand-icon, chevron-down, timeline-line-mobile/desktop, zigzag patterns found
- max-height: none confirmed, right: 23px confirmed
- All 4 new icons and fields present
