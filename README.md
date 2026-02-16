# Explorer

A React app to browse GitHub repositories from **Pera Wallet**, **Algorand Foundation**, and **Algorand**. Built for the Algorand ecosystem coding challenge.

## Features

- **List view**: All repos from the three organizations, sorted by last updated
- **Filter by org**: All, Pera Wallet, Algorand Foundation, Algorand
- **Search**: By repository name
- **Favorites**: Heart toggles; favorites persisted in `localStorage`; dedicated Favorites tab
- **Detail view**: About, stats, license, language, dates; open issues (first 10), latest release, README

## Stack

React 19, Vite 7, React Router, TanStack React Query, Octokit, Tailwind CSS, TypeScript (types).

## Quick start

```bash
npm install
npm run dev
```

Optional: add a [GitHub token](https://github.com/settings/tokens) to avoid rate limits. Create `.env`:

```
VITE_GITHUB_TOKEN=ghp_YourToken
```

Restart the dev server after changing `.env`.

## Scripts

- `npm run dev` – development server
- `npm run build` – production build
- `npm run preview` – preview production build
- `npm run lint` – ESLint
- `npm test` – run tests (Jest + React Testing Library)
- `npm run test:watch` – run tests in watch mode
- `npm run test:coverage` – run tests with coverage report

## Project structure

```
src/
├── api/         # GitHub API (Octokit)
├── components/  # Repo components
├── constants/   # Org names and labels
├── context/     # Favorites (Context + localStorage)
├── hooks/       # useRepos, useRepoDetail (React Query)
├── pages/       # RepoList, RepoDetail
└── types/       # Repository, OrganizationName
```
