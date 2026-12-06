<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- The imported AERON app remains static in public/aeron/ and is shown full-screen on / via an iframe; keep unrelated imported behavior intact when making requested changes, because it preserves the original app.
- World clocks use a separate browser module and a bundled GeoNames city directory, loaded only when Clocks opens, with paginated results and IANA time-zone formatting; why: worldwide coverage must not overload the page or alter the flight airport database.
- Home-screen installability is declared at the site root: public/manifest.webmanifest plus PNG icons in public/icons/, linked from the head in src/routes/__root.tsx; why: browsers ignore a manifest inside the iframe, so only the top-level page can offer Add to Home Screen.
- Serve the pre-upgrade AERON HTML and iframe route from revision 7c03ea8; keep upgrade modules and Cloud storage dormant rather than deleting stored records, because restoration must preserve existing data without reintroducing the upgrade UI.
- Change the service-worker cache version when restoring app files; why: installed devices must not retain the rejected upgrade in their offline cache.
- Add the subscription preview through isolated static modules using the original app tokens; keep it display-only until checkout is approved, because reviewing plans must never charge users or change existing access.
- The owner Lifetime Pass is unlocked by tapping the AERON logo 3 times and entering a private code; only its SHA-256 hash lives in public/aeron/owner-pass.mjs; why: the static app source is public, so the plain code must never ship.
