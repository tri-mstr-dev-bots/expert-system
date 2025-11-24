# Design Guidelines - Audio Website Routing Fix

## Project Context
This is a **maintenance and fix project** for an existing audio website, not a redesign. The goal is to preserve the current design while fixing routing issues.

## Design Approach: Preservation

Since this is a fix for existing functionality, the design approach is to **maintain the current visual design** while ensuring all pages are accessible.

### Core Principles
- **Preserve existing aesthetics**: Keep all current styling, colors, typography, and layouts intact
- **Maintain consistency**: Ensure fixed pages match the working home page's design language
- **Zero visual regression**: The fix should be invisible to users - only functionality improves

## Technical Design Constraints

### Routing Requirements
- All navigation links must resolve to their intended pages
- URL structure should remain unchanged to preserve any existing bookmarks/links
- Browser back/forward buttons must work correctly
- Direct URL access to any page should work (no 404s)

### Navigation Consistency
- Navigation menu behavior should be identical across all pages
- Active/current page indicators should work on all routes
- All internal links must be validated and functional

## Preservation Checklist

**Header/Navigation**: Keep existing menu structure, styling, and interactions
**Footer**: Maintain current footer design and links  
**Page Layouts**: Preserve each page's existing structure and content hierarchy
**Typography**: Keep all font choices, sizes, and text styling
**Spacing**: Maintain current padding, margins, and layout rhythm
**Components**: Preserve all existing UI components (buttons, cards, forms, etc.)
**Responsive Behavior**: Keep current mobile/tablet/desktop breakpoints and behaviors

## Quality Standards

- All pages should load with the same performance as the working home page
- No broken links or navigation dead-ends
- Smooth transitions between pages (if currently implemented)
- Consistent user experience across all routes

**Goal**: Users should not notice any visual changes - they should simply find that all pages now work as expected.