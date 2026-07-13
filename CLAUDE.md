# CLAUDE.md — AI Collaboration Guide

## Project Type
Frontend capstone project — AI-Assisted Frontend Development track.

## Tech Stack
- **Core:** HTML, CSS, JavaScript (vanilla)
- **Potential upgrade:** React or Next.js if scope requires it
- **Tooling:** Node.js, npm
- **AI assistant:** Claude Code via OpenCode

## Coding Style
- Prefer simple, readable, maintainable code.
- Favor clarity over cleverness.
- Keep components small and focused.
- Use semantic HTML and accessible patterns.
- Minimize external dependencies; add only when clearly justified.

## Collaboration Conventions
- **Commits:** Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, etc.).
- **Changes:** Briefly explain the intent behind important file changes.
- **Architecture:** Ask before making major structural decisions.
- **Scope:** Do not modify files unrelated to the current task.
- **Formatting:** Keep output beginner-friendly but professional.

## Workflow
1. Discuss approach before writing code.
2. Stage and commit logically grouped changes.
3. Run relevant checks before finalizing commits.
4. Update README when setup or conventions change.

## Project Rules (Learned from Drill)
1. **Test-before-merge:** Always include tests in the prompt ("write it, then write tests and run them"). Never accept generated code without a passing test suite.
2. **Spec edge cases explicitly:** Vague prompts miss whitespace trimming, optional fields, and bounds checking. Include constraints (min/max, required/optional, format regex) directly in the prompt.
3. **Verify ARIA and semantics manually:** AI can generate `aria-describedby` IDs that don't match actual element IDs. Always spot-check accessibility attributes in the rendered HTML.
