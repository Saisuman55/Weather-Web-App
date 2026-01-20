## 2024-05-22 - Loading State & Accessible Forms
**Learning:** Users on slow connections were likely double-submitting forms due to lack of visual feedback, and screen reader users had no context for the "Search" input.
**Action:** Always couple async actions with disabled states and `aria-live` regions for status updates.
