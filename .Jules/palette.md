# Palette's Journal

## 2026-01-22 - Communicating State in Search Forms
**Learning:** Users often double-submit forms when there's no visual feedback. Disabling the button and changing text (e.g., "Searching...") provides immediate confirmation and prevents errors. Accessibility relies on this state being programmatically available via `disabled` attributes.
**Action:** Always implement disabled/loading states for async actions, even for "fast" APIs.
