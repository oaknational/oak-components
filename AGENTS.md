# AGENTS.md

## What this repository is

`@oaknational/oak-components`: Oak National Academy's React and TypeScript component library, built with styled-components and published to npm. Oak's React and Next.js apps, such as Oak-Web-Application, use it. Storybook is both the development environment and the components' documentation.

## Commands

- Install: `pnpm install`, on the Node version in `.nvmrc`. First copy `.env.example` to `.env`; the README says where to find the values.
- Storybook: `pnpm storybook`, on port 6006
- Unit and snapshot tests: `pnpm test:ci` (`pnpm test` watches). Update snapshots only for intended changes: `pnpm test:snapshot`.
- Story render tests: `pnpm test:storybook`, after `pnpm exec playwright install` once
- Type-check: `pnpm check-types`
- Lint: `pnpm lint`. Format: `pnpm format` (check only: `pnpm format:check`)
- Build the library: `pnpm build`
- Unused files and exports: `pnpm knip`
- CI runs the format check, lint, type-check, build and `test:ci` on every pull request. The pre-commit hook formats, lints and type-checks; the pre-push hook type-checks, tests and builds.

## Architecture

- `src/index.ts` is the public entry point. It re-exports `src/components`, `src/styles`, `src/test-helpers` and `src/hooks`, and whatever it exports is the library's public API.
- `src/components/<category>/<OakName>/` holds one component: `<OakName>.tsx`, `<OakName>.stories.tsx`, `<OakName>.test.tsx`, its `__snapshots__/` and an `index.ts`. Each category folder's `index.ts` re-exports its components.
- `src/components/internal-components/` holds components shared by several Oak components but not exported. `src/components/owa/` holds components built for Oak-Web-Application.
- `src/styles/theme/` holds the design tokens (colour, spacing, borders, drop shadow, opacity) and the default and dark themes. `src/styles/utils/` holds the `*Style` CSS helpers and their `*StyleProps`, and `src/styles/helpers/` the `parse*` functions.
- `src/docs/` holds the Storybook docs: naming conventions, organisational structure, designing components, reusable code and the tokens.
- `src/components/CopyPasteThisComponent/` is the template for a new component.
- Imports use the `@/` alias for `src/`.

## Rules

- Start a new component from `src/components/CopyPasteThisComponent/`, and follow `src/docs/namingConventions.mdx` and `src/docs/organisationalStructure.mdx`. Only `Oak`-prefixed items are exported, each from its category's `index.ts`; `Sub` and `Internal` components aren't. If it's unclear where a component belongs, ask in the #oak-components Slack channel.
- Use named exports, not default exports, and don't create circular imports between components. No linter checks either.
- Style with design tokens through the `*Style` utils and `parse*` helpers, never hard-coded values. Colour props use the `OakUiRoleToken` type, with the role token meant for that use, such as a background token only for backgrounds.
- Prefix styled-component props with `$`. They don't reach the DOM, so don't use `$` for anything else.
- Prefer separate components to variant props, only expose props that vary, and pass props explicitly rather than spreading `...rest`. `src/docs/designingComponents.mdx` and `src/docs/reusableCode.mdx` explain the trade-offs.
- Each component has a story with the right `title`, such as `components/Buttons/OakPrimaryButton`, and `argTypes` matching its prop types. Its tests render it with `renderWithTheme`, including a snapshot.
- When a snapshot changes, check it's a change you meant, including snapshots of other components. Check the stories of components that use the one you changed still work too.
- Changes to style tokens, or to base components such as `OakFlex` and `OakBox`, affect every component and every app that uses the library. Say so in the pull request.
- Check each new or changed component in Storybook's Accessibility panel, and fix what it reports. CI doesn't run these checks.
- Deprecate rather than delete: add `@deprecated` naming the replacement, with the "To be deprecated" comment above it, and add " (deprecated)" to the story's title.
- Commits follow Conventional Commits. semantic-release publishes on every merge to `main` and picks the version from the commit messages: `fix:` is a patch, `feat:` a minor and `BREAKING CHANGE:` a major. Changing or removing an exported component or prop is a breaking change.
- Before opening a pull request, go through the reviewer checklist in `pull_request_template.md`.

## Agent skills

This repository receives Oak's shared agent skills from the `@oaknational/oak-agent-skills` package. They're synced into `.agents/skills/`, and linked into `.claude/skills/` for Claude Code.

- Don't edit the synced skills here: `oak-skills check` fails on local edits, and the next sync would overwrite them.
- To improve a skill, edit it, then ask the user before running `pnpm exec oak-skills promote <skill>`. It opens a pull request in the central repository, which other people see, and restores the synced copy here.
- Which skills this repository receives is set by `oakSkills` in `package.json`.
