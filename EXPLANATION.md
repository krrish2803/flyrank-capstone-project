# How AI Assisted and What I Fixed

## What AI Did
- **Scaffolded the React project** — set up Vite + React boilerplate via CLI
- **Generated the SettingsForm component** — complete with validation logic, controlled inputs, ARIA attributes, and error handling
- **Generated the CSS** — form layout, focus states, error/success styles
- **Simplified the App shell** — replaced default counter demo with our settings form

## What I Did Manually (AI Corrections & Refinements)

### 1. Fixed missing `onBlur` handler
AI initially only validated on submit. I added `onBlur` validation so errors appear when the user leaves a field — not just after clicking Save.

### 2. Fixed error state cleanup
AI's initial implementation didn't clear field errors when the user started typing again. I added `onChange` to clear the `submitted` flag, and the `handleBlur` function to remove errors when corrected input is detected.

### 3. Added `novalidate` to form element
AI's form used browser-native validation alongside custom validation, causing duplicate error messages. I added `novalidate` to ensure only our custom validation runs.

### 4. Fixed `role="alert"` duplication
AI placed `role="alert"` on the error `<p>` elements, which would flash on every render. I ensured the error text only renders when there's an actual message, preventing empty ARIA announcements.

### 5. Removed unnecessary state
AI initially used `useState` for `submitted` with a `useEffect` to auto-clear after 3 seconds. I removed this — auto-hiding success messages is bad UX for accessibility users who may not read it in time.

## Key Learnings
- AI generates solid structure but misses interaction-level details (blur validation, error cleanup)
- Always test with keyboard-only navigation to verify focus states work
- `role="alert"` on empty elements causes screen readers to announce nothing useful
