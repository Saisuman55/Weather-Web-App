## 2025-02-14 - Loading State Accessibility
**Learning:** Adding visual loading states (disabled button, text change) is not enough for screen readers. Using `aria-live="polite"` on loading text and `role="alert"` on error messages ensures that users with assistive technologies are immediately informed of status changes without manual checks.
**Action:** Always wrap status messages (loading, success) in `aria-live` regions and error messages in `role="alert"` containers.
