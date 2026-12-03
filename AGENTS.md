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
- SOC visualization lives in its own component, labeled as simulation; uses SVG + CSS 3D, no WebGL deps — keeps bundle small and claims truthful.
- Reuse the parameterized document viewer for resume and portfolio PDFs so viewing/downloading point to the same source file.

- Delegate cursor-sheen tracking from one browser-safe hook and scope pointer coordinates to each nearest card, so decorative highlights stay lightweight and never intercept interaction.
