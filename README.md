# PatternLab — DSA Pattern Tracker

A lightweight Next.js 14 app for tracking interview-prep problems by pattern.

## Features
- 25 DSA, competitive-programming, and Java Streams practice patterns
- 130+ curated questions, including Codeforces problems and Java Streams exercises ordered Easy to Hard
- LeetCode, GeeksforGeeks, and Codeforces links, difficulty labels, search and category filters
- Per-problem status: Not started → Revising → Solved
- Per-problem notes for approach, edge cases and mistakes
- Overall and per-pattern progress indicators
- Browser localStorage persistence; no account or database required
- Responsive dark dashboard

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Vercel
Import this project/repository in Vercel and keep the default Next.js settings. No environment variables are required.

## Data persistence note
Progress is stored in the current browser's localStorage. It is not synced between devices or browsers. A future version can add Supabase authentication and cloud sync.
