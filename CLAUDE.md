# CLAUDE.md
This is test changes to test the test

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

-  — Start development server
-  — Production build (includes Contentlayer content generation)
-  — Start production server
-  — Format and lint with Rome ( + )

## Architecture

Next.js 13 App Router portfolio site using Contentlayer for MDX content, Tailwind CSS for styling, and Upstash Redis for pageview tracking.

**Key paths:**
-  — App Router pages and components (server components by default)
-  — Shared components (particles, nav, card, mdx renderer)
-  — Project content files with frontmatter (title, description, published, date, url, repository)
-  — Edge function for Redis pageview increment (IP-based dedup with SHA-256)
-  — Defines  and  document types, MDX plugins
-  —  hook for particle/card interactions

**Content pipeline:** Contentlayer processes  MDX files at build time. Projects must have  in frontmatter to appear. Computed fields generate  and  from file paths.

**Client vs Server:** Components using interactivity (particles, cards, nav) have  directives. Project listing pages fetch Redis pageview counts server-side with 60s ISR revalidation.

## Environment Variables

-  — Redis connection URL
-  — Redis auth token

## Path Alias

 maps to project root (tsconfig paths).