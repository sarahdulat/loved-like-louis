# Loved Like Louis

A statically generated Nuxt 4 site for sharing causes and updates. It uses Vue Options API components, scoped CSS, and Nuxt Content with Markdown. GitHub Actions deploys it to GitHub Pages.

## What is included

- Nuxt 4 with static site generation
- Vue Options API pages and components
- Scoped component CSS and a small global token stylesheet
- Typed Nuxt Content collections for causes and updates
- Markdown-powered detail pages
- Automatic GitHub Pages deployment

## Local setup

Requirements: Node.js 22.19 or a newer active LTS release.

```bash
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Add a cause

Create a Markdown file in `content/causes`, using a short URL-friendly filename:

```md
---
title: School supplies for a rural community
description: A short description shown on the home page.
date: 2026-10-06
featured: false
image: /images/school-supplies.jpg
imageAlt: Notebooks and pencils ready to distribute
---

Introduce the cause here using Markdown.
```

Images belong in `public/images`. The example above would use `public/images/school-supplies.jpg`.

Set `featured: true` to prioritize a cause in the homepage spotlight. If several causes are featured, the most recent takes precedence. The spotlight can also display these optional Markdown fields:

| Field | What to enter |
| --- | --- |
| `location` | The initiative’s location |
| `fundraisingFocus` | A short description of what the initiative is raising funds for |
| `donationUrl` | The initiative’s full donation link |
| `volunteerUrl` | The full link to an active volunteer opportunity or sign-up page |
| `volunteerRoles` | A list of opportunities, each with a `title` and `description` |
| `volunteerCommitment` | A shared label for the roles, such as Remote |

Adding at least one role or a volunteer URL creates a Volunteer section on the cause page. The homepage’s Volunteer button jumps to that section.

## Add an update

Create a Markdown file in `content/updates`:

```md
---
title: Gathering this November
description: Join us for a community gathering with music and activities.
date: 2026-11-08
category: Event
causeSlug: school-supplies
---

Add the full update here.
```

Allowed update categories are `News`, `Event`, `Community`, and `Milestone`. Collection rules live in `content.config.ts` and validate every Markdown file during the build.

Set `causeSlug` to the cause’s Markdown filename without the `.md` extension. For example, `school-supplies` links to `content/causes/school-supplies.md`. The update appears on that cause’s page, and its card links directly to the entry.

Add optional `location`, `image`, and `imageAlt` fields to show a location and photo on the update card. Store local photos in `public/images`. The homepage shows the two newest updates, and the Updates page lists them all.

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
