@AGENTS.md

# Package Management Rules

## IMPORTANT

- Never run package installation commands automatically.
- Never execute commands like:
    - `npm install`
    - `pnpm add`
    - `yarn add`
    - `bun add`

## Package Manager

- Always use `pnpm`.
- Never use `npm`, `yarn`, or `bun` unless explicitly requested.

## Expected Behavior

When a dependency is required:

1. Explain why the package is needed.
2. Provide the exact `pnpm` command to install it.
3. Do not install the package automatically.
4. Continue the implementation normally and assume the user will handle the installation manually.
5. If the missing package prevents code execution, clearly mention it without blocking the rest of the work.
