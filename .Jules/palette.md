## 2026-01-19 - Form Loading State & Feedback
**Learning:** Users often double-submit forms when there is no immediate visual feedback, especially on slower connections. Disabling the submit button and changing its text provides necessary confirmation. Additionally, `aria-live` regions are critical for screen reader users to know when global status changes (loading/error) occur without losing focus.
**Action:** Always couple async form submissions with a disabled state and visual indicator on the trigger element. Ensure global status messages use `role="status"` or `aria-live="polite"`.
