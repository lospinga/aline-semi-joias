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

## Store architecture
- Keep store directions in a shared browser-safe location module so destination links use the same confirmed address.
- Keep the storefront shell and browser-only favorite/bag state in `src/components/shop`; each content URL has a dedicated TanStack route for navigation and metadata.
- All bag and WhatsApp operations share the validation in `src/lib/catalog.ts`; only products explicitly released for sale with a code, positive price and stock can be ordered.
- The four DEMO products are hidden (visible=false) at the owner's request; the shop shows the lookbook pieces until real inventory is added.
- Products live in the Cloud `products` table (public reads visible rows, admin-only writes via `has_role`); the shop loads them through `fetchProducts` in `store.tsx` with the static list as fallback. Photos go to the private `product-images` bucket as long-lived signed URLs because the workspace blocks public buckets.
- Reference uploaded media through asset pointers; only the main page loads the optimized video, while collection imagery uses real extracted frames to avoid duplicate heavy video loads.

- Keep the manually supplied Instagram gallery separate from catalog data and use Embla for swipe, loop and navigation; auto-advance only while visible, unfocused and motion is permitted, without implying a live Instagram connection.
- Gift advisor AI runs only in `src/lib/gift-advisor.functions.ts` (server), recommending strictly from catalog IDs via a strict JSON schema; keeps prompts server-side and prevents invented products.
- Photo pieces live in `src/lib/lookbook.ts` and join visible Cloud rows in the shop; temporary presentation prices are applied in both sources so labels, bag totals and WhatsApp agree until official pricing replaces them.
- Product image inspection uses a dialog with react-zoom-pan-pinch for bounded, cursor-anchored zoom and touch panning; keep preview cropping separate so the full original remains inspectable.
