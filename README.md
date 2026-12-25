# Blog

https://soiram1994.github.io, in English and Greek. Built with Astro, published by GitHub Actions on every push to `main`.

A post is a Markdown file: `src/content/posts/en/<slug>.md` or `src/content/posts/el/<slug>.md`.
Files with the same slug are linked as translations. Maths goes between `$…$` or `$$…$$`.

```
---
title: Title
description: One sentence for lists and search results.
date: 2026-12-25
---
```

`npm run dev` shows the site locally, `npm test` checks it.
