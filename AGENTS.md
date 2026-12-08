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

- Keep the shared-password admin session as the sole gate for privileged server functions; the control-room effects are presentation only, not access control.
- Store ordered banner messages and their animations in `site_banner.messages` while retaining `message` and `link` as first-item compatibility fields; existing readers and data stay intact.
- Public guest profiles use a safe publication-filtered projection; mystery participation and per-visitor discovery remain server-only in signed cookies, so directory visits never unseal mystery files.

- The control room uses the shared public tokens, with the shared `--signal` accent as its highlight colour; why: one theme source, no admin-only palette.
- Route top-navigation clicks through the shared gate transition before client navigation; why: the visual transition remains consistent across pages without changing access controls.
- Keep server-only imports (session cookies, node:crypto) in `*.server.ts` modules loaded via dynamic import inside server-function handlers; why: static imports in `*.functions.ts` break the client bundle.
- Keep the built-in roster in a server-only module and manage its public visibility through directory_publication; why: draft overrides cannot fall back to public built-in identities.
- Query Twitch live status through the linked gateway on the server and show badges only for type=live responses; why: neither scheduled streams nor connection failures establish live status.
