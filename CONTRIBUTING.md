# Contributing to sardorakbarov.dev

Thank you for your interest in contributing! This is a personal portfolio site, but improvements, bug fixes, and suggestions are always welcome.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Project Structure](#project-structure)
- [Making Changes](#making-changes)
  - [Bug Fixes](#bug-fixes)
  - [New Features](#new-features)
  - [Adding or Editing Content](#adding-or-editing-content)
- [Code Style](#code-style)
- [Commit Guidelines](#commit-guidelines)
- [Submitting a Pull Request](#submitting-a-pull-request)

---

## Code of Conduct

Please be respectful and constructive in all interactions. Contributions that are disrespectful, spammy, or irrelevant will be closed without review.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [pnpm](https://pnpm.io/) v8 or higher (`npm install -g pnpm`)
- An [Upstash Redis](https://upstash.com) database (for pageview tracking)

### Local Setup

1. **Fork** the repository and clone your fork:

```sh
git clone https://github.com/<your-username>/sardorakbarov.dev.git
cd sardorakbarov.dev
```

2. **Install dependencies:**

```sh
pnpm install
```

3. **Set up environment variables:**

```sh
cp .env.example .env
```

Fill in your `.env`:

| Variable | Description |
|---|---|
| `UPSTASH_REDIS_REST_URL` | Redis REST URL from [Upstash Console](https://console.upstash.com) |
| `UPSTASH_REDIS_REST_TOKEN` | Redis REST token from [Upstash Console](https://console.upstash.com) |

4. **Start the development server:**

```sh
pnpm dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

---

## Development Workflow

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server with hot reload |
| `pnpm build` | Run a full production build (also generates Contentlayer types) |
| `pnpm start` | Serve the production build locally |
| `pnpm fmt` | Auto-format and lint all files with Rome |

> **Note:** Always run `pnpm fmt` before committing to ensure consistent code style.

---

## Project Structure

```
.
├── app/                    # Next.js App Router
│   ├── components/         # Shared UI components
│   │   ├── analytics.tsx   # Analytics integration
│   │   ├── card.tsx        # Project card component
│   │   ├── mdx.tsx         # MDX renderer
│   │   ├── nav.tsx         # Navigation bar
│   │   ├── page-transition.tsx
│   │   ├── particles.tsx   # Canvas particle system
│   │   └── scene.tsx       # Three.js 3D hero scene
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── projects/           # Projects listing & [slug] detail pages
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   └── page.tsx            # Homepage
├── content/
│   └── projects/           # MDX files for each project
├── pages/api/
│   └── incr.ts             # Edge API route — Redis pageview counter
├── public/                 # Static assets (fonts, images, og.png)
├── util/
│   └── mouse.ts            # useMousePosition hook
├── contentlayer.config.js  # Document types & MDX pipeline config
├── tailwind.config.js      # Tailwind theme & plugins
├── rome.json               # Linter & formatter config
└── global.css              # Global CSS and custom utility classes
```

---

## Making Changes

### Bug Fixes

1. Open an issue describing the bug before working on a fix (for non-trivial bugs).
2. Create a branch from `main`:
   ```sh
   git checkout -b fix/description-of-bug
   ```
3. Make your fix, run `pnpm fmt`, and verify with `pnpm build`.
4. Submit a pull request referencing the issue.

### New Features

1. Open an issue or discussion first to confirm the feature is a good fit.
2. Create a branch:
   ```sh
   git checkout -b feat/description-of-feature
   ```
3. Follow the existing component/page patterns (server components by default; add `"use client"` only when interactivity is required).
4. Run `pnpm fmt` and `pnpm build` before submitting.

### Adding or Editing Content

Project pages live in `content/projects/*.mdx`. Each file requires the following frontmatter:

```mdx
---
title: My Project
description: A short description of the project.
published: true
date: 2024-01-01
url: https://myproject.com        # optional
repository: username/repo-name    # optional
---

Your MDX content here...
```

- Set `published: false` to hide a project from the listing.
- Slug and path are computed automatically from the filename.
- MDX supports GitHub Flavored Markdown (`remark-gfm`) and syntax-highlighted code blocks (`rehype-pretty-code` with `github-dark` theme).

---

## Code Style

This project uses **Rome** for linting and formatting.

- Run `pnpm fmt` before every commit.
- TypeScript is required — avoid `any` types where possible.
- Use **server components** by default; only add `"use client"` when browser APIs or React hooks are needed.
- Follow the existing Tailwind CSS utility class patterns.
- Keep components small and focused.

---

## Commit Guidelines

Use clear, conventional commit messages:

```
feat: add contact form with email integration
fix: correct mobile nav overflow on small screens
content: add new project — my-open-source-tool
style: fix spacing on project cards
chore: update dependencies
```

| Prefix | When to use |
|---|---|
| `feat` | New feature or page |
| `fix` | Bug fix |
| `content` | Adding or editing MDX content |
| `style` | UI/CSS-only changes (no logic) |
| `refactor` | Code restructure without behavior change |
| `chore` | Dependency updates, config changes |
| `docs` | Documentation only |

---

## Submitting a Pull Request

1. Ensure your branch is up to date with `main`:
   ```sh
   git fetch origin
   git rebase origin/main
   ```
2. Run the full check before pushing:
   ```sh
   pnpm fmt && pnpm build
   ```
3. Push your branch and open a pull request against `main`.
4. Fill in the PR description — what changed and why.
5. A review will follow. Please respond to feedback promptly.

---

Thank you for contributing!
