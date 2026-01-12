## 2025-02-14 - Loading State & A11y Feedback
**Learning:** Users with slow connections need explicit feedback (button state + text change) to prevent frustration and duplicate submissions. Screen readers miss error messages unless `role="alert"` is present.
**Action:** Always implement disabled states for async actions and use live regions/roles for status updates.
