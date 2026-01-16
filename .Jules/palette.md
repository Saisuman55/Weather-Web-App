## 2024-03-21 - Search Interaction & Accessibility
**Learning:** Simple loading states (disabling inputs, changing button text) significantly improve perceived performance and prevent user error (double submissions). Adding `aria-live` to loading indicators is crucial because visual changes alone aren't announced to screen readers.
**Action:** Always pair visual loading states with `aria-live` regions and disable interactive elements during async operations.
