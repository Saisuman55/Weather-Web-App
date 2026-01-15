## 2025-02-18 - Search Input Accessibility and Feedback
**Learning:** Single-input search forms often lack visible labels, relying on placeholders which screen readers may ignore or treat inconsistently. Additionally, lack of immediate feedback on the submit button leaves users guessing.
**Action:** Always add `aria-label` to search inputs if a visible label is design-prohibited. Couple this with disabling the submit button and changing its text during loading states to provide immediate, accessible feedback.
