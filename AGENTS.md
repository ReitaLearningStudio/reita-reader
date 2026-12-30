<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

<!-- LOVABLE:END -->

## Technical decisions

- Keep images the site displays as real optimised files in `src/assets/` (share image in `public/`), never as `.asset.json` pointers: the live site is hosted on Netlify, where `/__l5e/` addresses return 404.
- Netlify auto-deploys every pushed commit to the live domain: add `[skip netlify]` to a commit message whenever the owner has not approved that change going live.
- Build every page from the shared pieces: colour tokens in `src/styles.css`, buttons, links and headings in `src/components/brand.tsx`, header and footer components, contact links in `src/lib/site.ts`; the owner asked for one reusable design system, not per-page styles.
- Keep growing content (programmes, class options, resources, videos, reviews, guides) in typed lists in `src/lib/`, with "coming soon" derived from a missing file or video id, so new offerings are added without touching page layouts.
- Reita Explores additions made by the owner live in the `explores_content` table and private `explores` bucket, edited at `/studio`; `src/lib/explores/content.ts` merges them over the built-in lists, which must still show when the backend is unavailable.
- Public registration is off and the Studio has one owner account: emailed password links go to the Lovable address, because the sign-in service rejects return links to the Netlify domain.
