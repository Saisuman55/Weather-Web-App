## 2024-03-24 - Search Experience Improvements
**Learning:** Even in simple forms, connecting global loading state to local inputs significantly reduces user uncertainty. Without this link, users often double-submit or wonder if the app is frozen.
**Action:** Always verify if parent components have async state (like `loading`) that can be passed down to interactive children to drive disabled states and feedback text.
