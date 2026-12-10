# Development workflow

## Requirements

- Node.js 22+
- npm 10+
- Git

## Setup

1. Clone the repository.
2. Run npm install.
3. Copy .env.example to .env.
4. Run npm run dev.

On Windows PowerShell, use Copy-Item .env.example .env.

## Quality checks

Run npm run check, npm run lint, npm run format:check, npm run test and npm run build before opening a pull request.

## Pull request process

1. Create a focused branch from main.
2. Make a small, reviewable change.
3. Run the quality checks.
4. Open a pull request using the repository template.
5. Review the diff and CI results before merging.
6. Keep main deployable.
