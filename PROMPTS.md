# Prompts Used

## Prompt 1 — Project setup
> "Create a Vite + React project in a `frontend/` directory. Use the React template."

**Result:** Scaffolded project with `npm create vite@latest frontend -- --template react`, installed dependencies.

## Prompt 2 — Settings form component
> "Replace the default Vite template with a settings form. Create a `SettingsForm` component with:
> - Three fields: name (required, 2-50 chars), email (required, valid format), age (optional, 1-150, integer)
> - Per-field validation with inline error messages
> - ARIA attributes: `aria-required`, `aria-describedby` for errors, `role="alert"` on error messages, `role="status"` with `aria-live="polite"` on success feedback
> - `novalidate` on the form, manual validation on submit
> - Visual error states (red border) and success feedback
> - Use React useState for form state management
> - Clean, accessible CSS"

**Result:** Generated `SettingsForm.jsx` with validation functions, controlled inputs, error/success states, and ARIA attributes.

## Prompt 3 — App wrapper
> "Simplify `App.jsx` to just render a container with the h1 title and the SettingsForm component."

**Result:** Replaced default counter demo with minimal App shell.

## Prompt 4 — Styling
> "Replace `App.css` with clean form styles: system font stack, responsive max-width container, focus indicators with box-shadow transitions, error border color, error/success message styles."

**Result:** Full CSS with accessibility-focused focus states and responsive layout.

## Prompt 5 — Build verification
> "Run `vite build` to verify the app compiles without errors."

**Result:** Build successful — no warnings, no errors.

## Prompt 6 — Documentation
> "Create PROMPTS.md and EXPLANATION.md files documenting the AI collaboration process."

**Result:** These files.
