# nabinkhatiwada.com.np

Personal website of Nabin Khatiwada — Next.js 16 (App Router, static export),
TypeScript, Tailwind CSS v4, Motion, MDX.

```bash
npm install
npm run dev        # http://localhost:3000 (drafts visible)
npm run build      # production build
npm run preview    # serve ./out locally
```

## Editing content — no component changes needed

| What | Where |
| --- | --- |
| Name, headline, focus, location, **email**, SEO description | `data/site.ts` |
| Social profiles (only non-null URLs are shown) | `data/socials.ts` |
| Experience (dates, summaries, company links) | `data/experience.ts` |
| Skills | `data/skills.ts` |
| Projects (kind, role, status, links, visual) | `data/projects.ts` |
| "Beyond code" interests | `data/interests.ts` |
| Blog categories | `data/writing.ts` |
| Articles | `content/blog/*.mdx` — see `content/blog/_README.md` |

Fields left as `null` are simply not rendered, so nothing placeholder-like
appears on the live site.

### Writing an article

Create `content/blog/my-post.mdx` with frontmatter (`title`, `description`,
`date`, `category`, optional `tags`, `updated`, `draft`). Drafts appear only in
`npm run dev`. Delete `content/blog/post-template.mdx` once you no longer need
the formatting reference. Each post gets its own page, Open Graph image,
`BlogPosting` structured data, sitemap entry and RSS item (`/writing/rss.xml`).

## Contact form

The site is static, so the form posts from the browser to
[FormSubmit](https://formsubmit.co), which emails the message to the address in
`contactFormEndpoint` (`data/site.ts`). Validation runs with zod; spam
protection is a honeypot, a minimum fill time, a per-browser rate limit, a
link-density check, plus FormSubmit's own filtering.

**One-time activation:** the first real submission triggers an email from
FormSubmit to nawin.khatiwada@gmail.com — click the activation link and all
later messages are delivered. FormSubmit then offers a random alias you can use
in place of the address in `contactFormEndpoint`.

## Structure

```
app/          routes, metadata routes (sitemap, robots, manifest, OG images, icons)
components/   home sections, layout, projects, blog, contact, theme, ui primitives
content/      MDX articles
data/         all personal content
lib/          posts loader, MDX renderer, SEO/JSON-LD helpers, contact action
```

Moving to a CMS later: replace the loaders in `lib/posts.ts` and the arrays in
`data/` with fetches — components only consume typed data.

## Deploy — GitHub Pages + Cloudflare DNS

`next build` produces a fully static site in `./out` (`output: "export"`,
`trailingSlash: true`). `.github/workflows/deploy.yml` builds and deploys it on
every push to `main`. `public/CNAME` and `public/.nojekyll` are included.

1. Push this folder to a GitHub repo, default branch `main`.
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Same page → Custom domain: `nabinkhatiwada.com.np` → Save
   (with Actions deploys, this setting — not the CNAME file — is what counts).
4. Cloudflare → DNS for `nabinkhatiwada.com.np`, all **DNS only** (grey cloud):

   | Type | Name | Content |
   | --- | --- | --- |
   | A | `@` | 185.199.108.153 |
   | A | `@` | 185.199.109.153 |
   | A | `@` | 185.199.110.153 |
   | A | `@` | 185.199.111.153 |
   | AAAA | `@` | 2606:50c0:8000::153 |
   | AAAA | `@` | 2606:50c0:8001::153 |
   | AAAA | `@` | 2606:50c0:8002::153 |
   | AAAA | `@` | 2606:50c0:8003::153 |
   | CNAME | `www` | `nawinkhatiwada.github.io` |

5. Once GitHub's DNS check passes and the certificate is issued, tick
   **Enforce HTTPS**.
6. Recommended: GitHub → your profile Settings → Pages → **Add a domain** and
   add the `_github-pages-challenge-nawinkhatiwada` TXT record it shows, to
   verify ownership and prevent takeover.

Preview the production build locally: `npm run build && npm run preview`.
