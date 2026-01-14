## 2026-01-14 - Inclusive Micro-UX
**Learning:** Adding `aria-label` to inputs without visible labels improves accessibility without altering the visual design, respecting the "micro-UX" constraints. Using `role="alert"` for errors ensures immediate feedback.
**Action:** When working on existing designs where adding a visual label is not feasible (e.g. strict design constraints), use `aria-label` and verify with Playwright `get_by_label`.
