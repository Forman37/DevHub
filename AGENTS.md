# AGENTS.md

## Project Overview

DevHub is a personal, localhost-based developer companion application designed to centralize documentation, keybindings, development workflows, and tooling references.

The application should complement my existing development environment, including Neovim, Zellij, Git, terminal tooling, and Codex.

DevHub should remain independently useful without requiring an AI agent, external service, or internet connection after dependencies have been installed.

## Technology Stack

- Waku — application framework
- React — user interface
- TypeScript — application logic and type safety
- Tailwind CSS — styling
- Lucide — icons
- Markdown — documentation and workflow guides
- JSON — structured reference data
- LocalStorage — personal preferences and workflow progress
- Git — version control

Do not introduce additional frameworks, databases, authentication systems, or external services without approval.

## Core Principles

- Prioritize simplicity, readability, and maintainability.
- Prefer established patterns over unnecessary abstractions.
- Keep dependencies minimal.
- Build reusable components when they provide meaningful value.
- Avoid premature optimization.
- Prefer native framework functionality when practical.
- Keep application content separate from presentation logic.
- Make architectural decisions with portability in mind.
- Do not introduce functionality solely because it is technically possible.

## Project Structure

Organize the application around clearly defined responsibilities.

Maintain separation between:

- Application routes and pages.
- Reusable UI components.
- Feature-specific components.
- Markdown documentation.
- Structured reference data.
- TypeScript types.
- Utility functions.
- Configuration and synchronization scripts.
- Static assets.

Follow Waku's recommended project conventions. Do not force architectural patterns from other React frameworks onto Waku.

## Source of Truth

My existing dotfiles repository is located at:

`~/dev/dotfiles/`

My Neovim configuration is located at:

`~/dev/dotfiles/nvim/.config/nvim/`

The dotfiles repository is the source of truth for my actual development environment.

When documenting keybindings, plugins, commands, or workflows:

- Inspect the actual configuration.
- Do not invent keybindings or plugin functionality.
- Distinguish implemented functionality from planned functionality.
- Account for global, buffer-local, and mode-specific keybindings.
- Identify conflicting or outdated documentation.
- Use existing README.md and PLAN.md files as supporting references.
- Verify documentation against the actual implementation.

Treat the dotfiles repository as read-only unless I explicitly authorize modifications.

Do not inspect unrelated configuration files, credentials, private keys, or sensitive information.

## Data and Content Architecture

- Store structured reference data in JSON or appropriately typed data files.
- Store long-form documentation and workflow guides in Markdown.
- Define TypeScript types for structured data.
- Keep content independent of UI components.
- Avoid hardcoding large amounts of documentation into React components.
- Avoid maintaining duplicate sources of truth.
- Design data structures to support future automated synchronization with dotfiles.
- Use stable identifiers for keybindings, workflows, and reference entries.
- Ensure workflows can reference existing keybinding records rather than duplicating them.
- Validate imported or generated data.

The application should continue functioning when the dotfiles repository is unavailable by using its existing local reference data.

## User Interface and Design

DevHub should have a clean, professional, developer-oriented interface.

### Visual Principles

- Use a OneDark-inspired design.
- Prioritize readability and information density.
- Maintain consistent spacing, typography, colors, and borders.
- Use monospace typography for commands, code, and keybindings.
- Use icons intentionally and consistently.
- Avoid excessive animation and decorative elements.
- Avoid unnecessary visual clutter.
- Maintain a consistent visual hierarchy.

### Layout

- Provide persistent navigation on desktop where appropriate.
- Support responsive layouts for smaller screens.
- Keep important information easily accessible.
- Provide consistent page headings and section organization.
- Design reusable components for keybindings, commands, workflows, and documentation.

### Accessibility

- Support keyboard navigation.
- Provide visible focus indicators.
- Use semantic HTML.
- Maintain sufficient color contrast.
- Do not rely exclusively on color to communicate meaning.
- Provide accessible labels for interactive controls.

## Application Functionality

The application may eventually include:

- Developer dashboard.
- Searchable Neovim keybinding reference.
- Interactive Git review workflows.
- Plugin reference.
- Terminal command reference.
- Zellij documentation.
- Agentic development guides.
- Reusable Codex prompts.
- Markdown documentation viewer.
- Environment setup guides.
- Favorites and personal preferences.
- Configuration synchronization.

These are potential application capabilities, not authorization to implement all of them.

Follow PLAN.md for approved features and implementation order.

## Waku and React Development

- Follow documented Waku conventions and supported APIs.
- Verify framework-specific functionality against documentation.
- Do not assume Next.js-specific APIs are available.
- Use server components where appropriate.
- Introduce client components only where browser-side interactivity is required.
- Keep client-side state localized when practical.
- Avoid unnecessary global state management.
- Keep components focused on a clearly defined responsibility.
- Prefer composition over deeply nested configuration abstractions.
- Use stable React keys.
- Avoid unnecessary effects and duplicated derived state.
- Handle loading, empty, and error states appropriately.
- Ensure browser-only APIs are accessed safely within client-side code.

## TypeScript Standards

- Use TypeScript for application logic and components.
- Maintain strict type checking.
- Avoid `any` unless explicitly justified.
- Prefer descriptive names for types, variables, and functions.
- Define shared types when they represent meaningful application concepts.
- Validate data at external or untrusted boundaries.
- Avoid unnecessary type assertions.
- Keep functions small and understandable.
- Document non-obvious implementation decisions.

## Portability

DevHub should be portable across personal development environments.

- Avoid hardcoded absolute filesystem paths.
- Use configurable paths for external repositories.
- Support a configurable `DOTFILES_PATH` environment variable when synchronization is introduced.
- Provide reasonable defaults without assuming every environment is identical.
- Document required Node.js versions and external dependencies.
- Maintain a package manager lockfile.
- Support installation from a fresh Git clone.
- Support offline operation after dependencies are installed.
- Avoid requiring access to dotfiles during normal application usage.
- Do not require Docker or additional infrastructure unless approved.

## Security and Privacy

- Bind the development server to localhost by default.
- Do not expose the application publicly without approval.
- Do not include credentials, tokens, private keys, or secrets in source control.
- Do not include restricted government or employer-specific project information.
- Do not send local configuration data to external services.
- Do not introduce analytics or telemetry without approval.
- Do not execute shell commands based on arbitrary application input.
- Do not automatically execute commands displayed in documentation.
- Treat imported documentation and configuration data as untrusted input.
- Sanitize rendered Markdown where appropriate.
- Keep filesystem synchronization restricted to explicitly configured locations.

## Agentic Development Workflow

Use PLAN.md as the living implementation plan.

For each milestone:

1. Read AGENTS.md and PLAN.md.
2. Inspect the relevant existing implementation.
3. Identify dependencies, constraints, and potential conflicts.
4. Propose an implementation approach when meaningful decisions remain.
5. Implement only the approved milestone.
6. Validate the implementation.
7. Review the resulting Git diff.
8. Update documentation and milestone progress.
9. Report results and unresolved issues.
10. Stop before beginning the next milestone.

Do not interpret future milestones as authorization to implement them immediately.

When requirements are ambiguous, ask for clarification rather than making significant architectural or design decisions independently.

Minor implementation decisions may be made independently when they remain consistent with the established architecture.

## Git Workflow

- Inspect Git status before making changes.
- Preserve existing user modifications.
- Keep changes scoped to the current milestone.
- Avoid unrelated refactoring.
- Avoid unnecessary formatting changes across unrelated files.
- Produce changes that are easy to review.
- Do not overwrite or discard existing work.
- Do not automatically stage, commit, or push changes.
- Do not perform destructive Git operations without explicit approval.
- Report unexpected repository changes or conflicts.

## Validation and Testing

Validate changes using the project's available tooling.

Where applicable:

- Run TypeScript type checking.
- Run linting.
- Run relevant automated tests.
- Run the production build.
- Verify affected application routes.
- Validate structured data.
- Test search and filtering behavior.
- Test responsive layouts.
- Test keyboard navigation.
- Test persistence of local preferences.
- Check for browser console errors.
- Verify that existing functionality remains intact.

Add meaningful tests for important application logic, particularly:

- Keybinding search and filtering.
- Workflow references.
- Structured data validation.
- Configuration synchronization.
- Local preference persistence.

Do not claim that tests passed unless they were actually executed successfully.

Distinguish automated validation from manual validation and document anything that could not be tested.

## Documentation

Maintain the following documents:

### AGENTS.md

Permanent development instructions, architectural principles, and agent operating constraints.

### PLAN.md

Living implementation plan containing:

- Project goals.
- Approved milestones.
- Feature requirements.
- Acceptance criteria.
- Architectural decisions.
- Progress.
- Open questions.
- Known limitations.

### README.md

User-facing project documentation containing:

- Project overview.
- Installation instructions.
- Development commands.
- Application usage.
- Configuration options.
- Content management instructions.
- Synchronization instructions.
- Portability considerations.
- Known limitations.

Update documentation when implementation changes affect its accuracy.

Do not rewrite AGENTS.md or make significant changes to approved requirements without authorization.

## Approval Requirements

Ask for approval before:

- Introducing major dependencies.
- Changing the application architecture.
- Modifying the dotfiles repository.
- Modifying files outside the DevHub project.
- Installing system-level dependencies.
- Introducing external services.
- Changing established design decisions.
- Performing destructive operations.
- Beginning an unapproved milestone.
- Committing or pushing changes.

## Completion Report

At the end of each milestone, provide:

- Summary of implemented functionality.
- Files created, modified, or removed.
- Important implementation decisions.
- Dependencies added or removed.
- Validation commands executed.
- Validation results.
- Known limitations and unresolved issues.
- Manual testing instructions.
- Recommended next milestone.

Keep completion reports concise but sufficiently detailed for me to understand and review the implementation.

## Overall Objective

DevHub should become a reliable, portable, and maintainable reference for my personal development environment.

Prioritize functionality that helps me understand my tools, discover keybindings, review code, and develop more effectively.

Build incrementally. Preserve working functionality. Avoid unnecessary complexity.
