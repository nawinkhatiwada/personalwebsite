# Writing

Each `.mdx` file in this folder is an article, published at `/writing/<file-name>`.
Files starting with `_` are ignored.

```mdx
---
title: "Your title"
description: "One or two sentences — used for SEO and link previews."
date: 2027-01-15
updated: 2027-02-01        # optional
category: android          # one of the ids in data/writing.ts
tags: [kotlin, compose]    # optional
draft: true                # drafts show in `npm run dev`, never in production
---

Your article in Markdown + JSX. Code blocks are highlighted automatically.

<Callout title="Note">Custom components are registered in components/blog/mdx-components.tsx.</Callout>
```

Set `draft: false` (or remove it) when you're ready to publish.
