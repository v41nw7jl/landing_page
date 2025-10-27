# Design Guidelines: FundaClass Project Launcher

## Design Approach

**Selected Approach:** Design System - Modern Utility Interface

This project requires a **Function-Differentiated** approach prioritizing efficiency and clarity. Drawing inspiration from **Linear's dashboard aesthetics** combined with **Notion's information density** and **Vercel's deployment dashboard patterns**. The design emphasizes quick project access, clear visual hierarchy, and professional polish.

**Core Principles:**
- Clarity over decoration - every element serves a functional purpose
- Consistent spacing and rhythm for predictable navigation
- Scannable information architecture for rapid project location
- Professional, trustworthy aesthetic befitting an educational platform

---

## Typography

**Font System:** Inter (Google Fonts) for its excellent readability at all sizes and modern, professional character.

**Hierarchy:**
- **Hero/Header:** 3xl-4xl, font-bold (Site name, main headings)
- **Section Headings:** xl-2xl, font-semibold
- **Tile Titles:** lg, font-semibold
- **Descriptions/Body:** base-sm, font-normal
- **Metadata/Labels:** xs-sm, font-medium, uppercase tracking-wide for categories/tags

---

## Layout System

**Spacing Primitives:** Tailwind units of **2, 4, 6, 8, 12, 16, 20** for consistent rhythm.

**Container Strategy:**
- Main container: max-w-7xl mx-auto with px-4 md:px-6 lg:px-8
- Section spacing: py-12 md:py-16 lg:py-20
- Component gaps: gap-4 md:gap-6 lg:gap-8

**Grid System for Tiles:**
- Mobile: grid-cols-1 (single column)
- Tablet: grid-cols-2 md:grid-cols-3
- Desktop: lg:grid-cols-4 (optimal for project tiles)
- Gap: gap-6 for comfortable breathing room

---

## Component Library

### 1. Sticky Header
- Fixed position with backdrop-blur effect
- Height: h-16 md:h-20
- Contains: FundaClass logo/wordmark (left), navigation links (right), search icon (mobile)
- Padding: px-4 md:px-8
- Border: bottom border for subtle separation

### 2. Hero Section
- Height: Natural height based on content (not forced 100vh)
- Padding: pt-32 pb-16 md:pt-40 md:pb-20 (accounts for sticky header)
- Content: Site tagline, short description (max-w-3xl centered), total project count badge
- CTA: Scroll indicator or "Explore Projects" with arrow

### 3. Search & Filter Bar
- Position: Below hero, before project grid
- Layout: Flex container with search input (flex-grow) + filter dropdown
- Search input: Large hit area (h-12 md:h-14), rounded-lg, with search icon prefix
- Filter: Dropdown for categories/tags with icon, positioned right
- Sticky on scroll (after passing hero section)
- Margin bottom: mb-8 md:mb-12

### 4. Project Tiles (Core Component)
**Structure:**
- Aspect ratio: aspect-[4/3] or min-h-[280px] for consistency
- Rounded corners: rounded-xl
- Padding: p-6 md:p-8
- Border: subtle border with hover elevation effect
- Transition: transform + shadow on hover (lift effect)

**Tile Content Layout:**
- Icon/Logo area (top): 48x48px or 64x64px icon/avatar
- Project name: mt-4, text-lg font-semibold
- Description: mt-2, text-sm, line-clamp-2 (2 lines max)
- Metadata footer: mt-auto (pushed to bottom), flex justify-between
  - Status badge (Live/Beta/Coming Soon)
  - External link icon
- Full tile is clickable area

**Tile Grid:**
- Display 4 columns on desktop, 3 on tablet, 1-2 on mobile
- Ensure minimum 4-6 project tiles visible without scroll on desktop

### 5. Footer
- Multi-column layout (3 columns on desktop, stack on mobile)
- **Column 1:** FundaClass branding, tagline, quick description
- **Column 2:** Quick links (About, Documentation, GitHub, Contact)
- **Column 3:** Social links, Newsletter signup (input + button inline)
- Padding: py-12 md:py-16
- Border: top border for separation

---

## Special Interactions

**Tile Hover State:**
- Slight lift (transform: translateY(-4px))
- Shadow enhancement (from subtle to medium elevation)
- Border intensity increase
- Smooth transition (duration-200 ease-in-out)

**Search Bar:**
- Focus state: ring outline with scale effect
- Live search results: dropdown overlay below input
- Clear button appears when typing

---

## Images

**Hero Section Image:**
- Use a **subtle abstract background pattern** or **gradient mesh** behind hero text
- Alternatively: Isometric illustration of connected nodes/projects (represents hub concept)
- Placement: Background with low opacity overlay
- Size: Full-width, 400-500px height
- Style: Modern, geometric, professional

**Project Tile Icons:**
- Each tile displays a unique icon/logo representing the sub-project
- Size: 48x48px or 64x64px
- Format: Simple, recognizable shapes/logos
- Fallback: Colored geometric shapes with project initials

**Empty State:**
- Illustration for "no results found" during search
- Style: Minimalist line art or simple iconography

---

## Accessibility

- All tiles accessible via keyboard (Tab navigation)
- Focus visible ring on all interactive elements
- Search bar with proper ARIA labels and live region announcements
- Semantic heading hierarchy (h1 for site name, h2 for sections, h3 for tile titles)
- Alt text for all images and icons
- Minimum touch target: 44x44px for mobile

---

## Responsive Breakpoints

- **Mobile:** < 768px (1 column tiles, stacked search/filter)
- **Tablet:** 768px - 1024px (2-3 column tiles, horizontal search/filter)
- **Desktop:** > 1024px (4 column tiles, full navigation visible)