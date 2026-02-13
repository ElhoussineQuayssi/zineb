# Timeline Enhancement Plan

## Objective
Add organized section headers to the timeline to group story moments into meaningful phases.

## Current State
- [`app/components/Timeline.tsx`](app/components/Timeline.tsx:1) - Vertical timeline with alternating cards, central spine, and animated nodes
- [`app/page.tsx`](app/page.tsx:1) - Contains `STORY_MOMENTS` data with 5 story moments per language

## Proposed Enhancement

### Section Structure
Group the 5 timeline moments into 3 meaningful phases:

| Phase | English | French | Arabic |
|-------|---------|--------|--------|
| 1 | "How We Met" | "Quand Nous Nous Sommes Rencontrés" | "حين التقينا" |
| 2 | "Growing Closer" | "Notre Approfondissement" | "اقترابنا" |
| 3 | "Our Forever" | "Notre Pour Toujours" | "أبدينا" |

### Timeline Moments Mapping
```
Phase 1 (How We Met):
  - When We Met at the Farm (Sept 2025)
  - Beach Tennis (Nov 2025)

Phase 2 (Growing Closer):
  - My Confession (Nov 19, 2025)
  - Assalam Foundation (After Nov 19)

Phase 3 (Our Forever):
  - Our Forever (Nov 19, 2025)
```

### Implementation Plan

#### 1. Update Data Structure
Modify `STORY_MOMENTS` in `app/page.tsx` to include section information:
```typescript
interface StorySection {
  header: string;  // Section title
  items: TimelineItem[];
}
```

#### 2. Enhance Timeline Component
Add section header rendering between timeline groups with:
- Section title with elegant typography
- Visual divider (decorative line or icon)
- Smooth fade-in animation on scroll
- Phase indicator (Phase 1, 2, 3)

#### 3. Update Translations
Add section titles to `TRANSLATIONS` object for all 3 languages.

#### 4. Styling Guidelines
- Section headers: Centered, italic text, soft color (#9b7b6f)
- Visual separator: Thin gradient line or decorative element
- Spacing: Generous padding before each new section
- Animation: Fade in + slight slide up when entering viewport

## Visual Design

```mermaid
graph TD
    A[Timeline Start] --> B[Phase 1 Header<br/>How We Met]
    B --> C[Moment 1: Farm]
    C --> D[Moment 2: Beach Tennis]
    D --> E[Phase 2 Header<br/>Growing Closer]
    E --> F[Moment 3: Confession]
    F --> G[Moment 4: Foundation]
    G --> H[Phase 3 Header<br/>Our Forever]
    H --> I[Moment 5: Wedding]
    I --> J[Timeline End]
    
    style A fill:#fce4ec,stroke:#e9b9b1
    style B fill:#fff3e0,stroke:#e9b9b1,rx:8
    style E fill:#fff3e0,stroke:#e9b9b1,rx:8
    style H fill:#e0f7fa,stroke:#e9b9b1,rx:8
    style J fill:#f3e5f5,stroke:#e9b9b1
```

## File Changes Required

1. **app/page.tsx**:
   - Restructure `STORY_MOMENTS` to include section groupings
   - Add section titles to `TRANSLATIONS`
   - Update `Timeline` component usage to pass sectioned data

2. **app/components/Timeline.tsx**:
   - Accept sectioned data format
   - Add section header rendering between groups
   - Add GSAP animations for section headers

## Next Steps
1. User approves plan
2. Switch to Code mode to implement changes
3. Test in all 3 languages (ar, fr, en)
4. Verify responsive design
