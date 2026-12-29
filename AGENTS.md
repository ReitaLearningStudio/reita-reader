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
- Until the owner approves a deployment, put `[skip netlify]` in every commit message: Netlify auto-deploys pushed commits.
