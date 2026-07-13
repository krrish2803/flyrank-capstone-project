# Workflow Comparison: Vague vs Precise Prompt

## Overview

Built a settings form (name, email, age) twice using different prompting strategies. The diff between `round-1` and `round-2` branches demonstrates how prompt quality directly affects code quality.

## Round 1 — Vague Prompt

Prompt: *"Build me a settings form with validation."*

- One-shot output, accepted as-is
- Single `public/index.html`, `public/style.css`, `public/app.js`
- Validation is a single `if (!name || !email)` check — no email format validation, no age bounds
- Error message is a generic catch-all text node (`public/app.js:8`)
- No `role` attributes, no `aria-*`, no semantic `<main>` element
- CSS uses generic `Arial`, fixed `400px` width (not responsive), no focus indicators
- No tests, no package.json, no separation of concerns

## Round 2 — Precise Prompt

Prompt included file paths, constraints (2-50 char name, valid email regex, age 1-150), accessibility requirements, and a "write it, then write tests and run them" verification step. Used an explore-plan-code loop.

Key differences visible in the diff (`git diff round-1..round-2`):

### Correctness
- **Round 1** (`public/app.js:8`): `if (!name || !email)` accepts `"  "` as valid. No email format check. Accepts age `-5`.
- **Round 2**: Per-field validation with trimming (`public/app.js:13-15`), regex email check (`public/app.js:20`), age range 1-150 (`public/app.js:27`). Caught that `validateAge` returned `''` for empty instead of an error — a bug I spotted that the AI initially missed.

### Accessibility
- **Round 1**: No ARIA attributes. Plain `<div>` container. No error regions.
- **Round 2**: `aria-required`, `aria-describedby` pointing to error paragraphs, `role="alert"` on errors, `role="status"` with `aria-live="polite"` on success (`public/index.html:13-30`). Semantic `<main>` element.

### Edge Cases
- **Round 1**: None handled. Whitespace passes validation. Age field accepts anything.
- **Round 2**: Empty/whitespace rejection, min/max length for name, integer-only check for age, optional age field allowed (`src/validation.js:24-25`). 17 unit tests cover all paths (`tests/validation.test.js`).

### Review Effort
- **Round 1**: Near-zero. I accepted the output without checking anything.
- **Round 2**: Required reading through validation logic, verifying edge cases in tests, and catching the missing `aria-describedby` IDs in the HTML. The AI got the structure right, but I had to correct one error message to match the spec.

## AI Mistake Caught

In Round 2, the AI initially wrote `validateAge` to return an error for empty strings instead of treating age as optional. I caught this during test review — the test `'accepts empty age (optional)'` initially failed. Fixed by adding the early return for empty values in `src/validation.js:24-25`.

## Conclusion

The vague prompt produced working but fragile code with no tests. The precise prompt produced test-covered, accessible, edge-case-handling code. The difference isn't "the AI got better" — **I directed better**. Specs, constraints, and a verification loop are what separate production-ready output from a prototype.
