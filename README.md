# ShaktiLabs

Static Astro site for [shaktilabs.org](https://shaktilabs.org). The site builds with Node.js 24 and needs no environment variables or server adapter.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

## Deploy on Vercel

Import your repository as an Astro project. The checked-in `vercel.json` uses `npm run build` and publishes `dist`. Select Node.js 24 if necessary, add `shaktilabs.org` in Vercel Domains, and redirect `www.shaktilabs.org` to the bare domain if you configure both. Keep deployment protection on non-public previews if they should not be indexed.

After launch, submit `https://shaktilabs.org/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools.

## Update research and projects

- **Papers:** `src/content/papers/`. The slug comes from the filename; keep it stable. For a public preprint, use `kind: preprint`, supply the exact bibliographic fields, and place the abstract in the Markdown body. The HTML citation metadata and the downloadable BibTeX come from the same record. When a submission goes public, update its existing file rather than changing its URL.
- **Ongoing work:** Use `kind: in-progress`, a plain-language status, and a summary. These pages omit scholarly citation metadata while no public record is available.
- **Software:** `src/content/projects/`. For projects without a verified repository, leave the `repo` field absent.
- **Typography:** `src/styles/site.css` is the single place to adjust the paper-style font stack and type sizes. EB Garamond is self-hosted by the build.
