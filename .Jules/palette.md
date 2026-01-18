## 2025-02-18 - Accessibility Retrofitting in Tight Layouts
**Learning:** Adding visible `<label>` elements to existing flexbox layouts (like `form { display: flex }`) can break the visual design if `flex-direction` isn't handled for the new element.
**Action:** Use `aria-label` on the input element to provide immediate screen reader support without altering the visual DOM structure or requiring CSS refactoring, while planning for a visible label redesign in the future.
