## 2025-02-12 - [Search Interaction Accessibility]
**Learning:** Adding `aria-label` to inputs without visual labels is a critical quick-win for accessibility, especially when visual redesigns are restricted.
**Action:** Always check form inputs for associated labels. If missing and a visual label cannot be added, use `aria-label`.

## 2025-02-12 - [Loading State Feedback]
**Learning:** Users need immediate feedback during async operations. Disabling the submit button and changing its text (e.g., "Searching...") prevents double-submission and reduces uncertainty.
**Action:** Ensure all async triggers have a loading state that disables interaction and provides visual feedback.
