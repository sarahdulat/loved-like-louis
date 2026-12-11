# Loved Like Louis

A statically generated Nuxt 4 site for sharing stories and updates. It uses Vue Options API components, scoped CSS, and Nuxt Content with Markdown. GitHub Actions deploys it to GitHub Pages.

## What is included

- Nuxt 4 with static site generation
- Vue Options API pages and components
- Scoped component CSS and a small global token stylesheet
- Typed Nuxt Content collections for stories and updates
- Markdown-powered detail pages
- Automatic GitHub Pages deployment

## Local setup

Requirements: Node.js 22.19 or a newer active LTS release.

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Add a story

Create a Markdown file in `content/stories`, using a short URL-friendly filename:

```md
---
title: A Sunday with Louis
description: A short description shown on the home page.
date: 2026-10-06
featured: false
image: /images/sunday-with-louis.jpg
imageAlt: Louis smiling in the garden
---

Write the story here using Markdown.
```

Images belong in `public/images`. The example above would use `public/images/sunday-with-louis.jpg`.

Set `featured: true` to prioritize a story in the homepage spotlight. If several stories are featured, the most recent takes precedence. The spotlight can also display these optional Markdown fields:

| Field | What to enter |
| --- | --- |
| `location` | The initiative’s location |
| `fundraisingFocus` | A short description of what the initiative is raising funds for |
| `donationUrl` | The initiative’s full donation link |
| `volunteerUrl` | The full link to an active volunteer opportunity or sign-up page |

## Add an update

Create a Markdown file in `content/updates`:

```md
---
title: Gathering this November
description: Join us for an afternoon of stories and music.
date: 2026-11-08
category: Event
---

Add the full update here.
```

Allowed update categories are `News`, `Event`, `Community`, and `Milestone`. Collection rules live in `content.config.ts` and validate every Markdown file during the build.

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **GitHub Actions** as the source.
4. Push a commit or run the **Deploy to GitHub Pages** workflow manually from the Actions tab.

The workflow automatically detects whether the site is hosted at `username.github.io` or beneath a repository path such as `username.github.io/loved-like-louis`. No manual base URL is required.

Every push to `main` installs dependencies, generates the static site, and deploys `.output/public` to GitHub Pages.

## Custom domain

Configure the domain in **Settings → Pages**. If you add a `CNAME` file, put it in `public/CNAME` so Nuxt copies it into every generated build.

## Useful commands

```bash
npm run dev          # Start the local development server
npm run typecheck    # Check Nuxt and Vue types
npm run generate     # Generate the static site locally
npm run build:github # Build with the GitHub Pages preset
```
