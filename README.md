<div align="center">
  <a href="https://sardorakbarov.dev"><h1 align="center">sardorakbarov.dev</h1></a>

My personal portfolio website, built with [Next.js](https://nextjs.org/), [Tailwind CSS](https://tailwindcss.com/), [Upstash](https://upstash.com), [Contentlayer](https://www.contentlayer.dev/), and deployed to [Vercel](https://vercel.com/).

</div>

<br/>

## Tech Stack

- **Framework:** [Next.js 13](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Content:** [Contentlayer](https://www.contentlayer.dev/) + MDX
- **Database:** [Upstash Redis](https://upstash.com) (pageview tracking)
- **3D / Animation:** [Three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [Framer Motion](https://www.framer.com/motion/), [GSAP](https://gsap.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linting / Formatting:** [Rome](https://rome.tools/)

## Features

- Interactive 3D hero scene with particles
- Project showcase with live pageview counters (Redis + ISR)
- MDX-powered project pages with syntax highlighting
- Animated page transitions
- Fully responsive, dark-themed UI

## Running Locally

```sh
git clone https://github.com/sardorakbarov/sardorakbarov.dev.git
cd sardorakbarov.dev
```

Create a `.env` file based on [`.env.example`](.env.example):

```sh
cp .env.example .env
```

Fill in the required environment variables:

| Variable | Description |
|---|---|
| `UPSTASH_REDIS_REST_URL` | Redis REST connection URL from [Upstash](https://upstash.com) |
| `UPSTASH_REDIS_REST_TOKEN` | Redis REST auth token from [Upstash](https://upstash.com) |

Then install dependencies and run the development server:

```sh
pnpm install
pnpm dev
```

The site will be available at [http://localhost:3000](http://localhost:3000).

## Build & Development Commands

| Command | Description |
|---|---|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build (generates Contentlayer content) |
| `pnpm start` | Start production server |
| `pnpm fmt` | Format and lint with Rome |

## Project Structure

```
.
├── app/                    # Next.js App Router pages & components
│   ├── components/         # Shared components (particles, nav, card, mdx, scene)
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   └── projects/           # Projects listing & detail pages
├── content/
│   └── projects/           # MDX project files (frontmatter + content)
├── pages/api/
│   └── incr.ts             # Edge function — Redis pageview increment
├── public/                 # Static assets (fonts, images, og.png)
├── util/
│   └── mouse.ts            # useMousePosition hook
├── contentlayer.config.js  # Contentlayer document types & MDX plugins
└── global.css              # Global styles
```

## Docker

A `Dockerfile` is included for containerised deployments:

```sh
docker build -t sardorakbarov-dev .
docker run -p 3000:3000 --env-file .env sardorakbarov-dev
```

## Cloning / Forking

Please remove all of my personal information (projects, images, etc.) before deploying your own version of this site.
