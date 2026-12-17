## 1.9.136 (Horizon) — Keep generated Blog Hub Code visible
- Show Hub page Linking Code as soon as Blog title and URL are available, including when an existing Blog draft is reopened after filling/publishing.
- Keep the code visible after Generate Preview and whenever its fields produce a valid link.

## 1.9.135 (Horizon) — Save the latest edited Blog CTA before WordPress
- Flush any pending Button Code / CTA edit before opening WordPress, so the latest URL and button HTML are used in the draft.
- Put Blog CTA preview buttons before the first H2, matching the generated Blog content.

## 1.9.134 (Horizon) — Put Blog CTAs before the first H2
- Place imported Blog CTA buttons before the first H2, matching the Landing Page placement.
- Apply the same placement when CTA buttons are edited after import, so the saved draft content and preview stay in sync.

## 1.9.133 (Horizon) — Match current Semrush check labels
- Updated the 21 excluded-check names to match Semrush’s current labels, including HTTPS singular, H1/title wording, and the separate outgoing internal/external nofollow checks.

## 1.9.132 (Horizon) — Wait for Semrush Site Audit search
- Wait for the Site Audit project search field to render after navigation instead of checking the page only once. If it remains unavailable, report the actual page title and URL for diagnosis.

## 1.9.131 (Horizon) — Salesforce ticket-driven Semrush audit
- Added a Salesforce ticket field to the Semrush menu tool. Find triggers the existing Salesforce lookup flow and fills the account name and website automatically.
- Search existing Site Audit projects, apply the 21 requested exclusions, and rerun only after all checks are found and verified.
- Existing publishing actions remain separate. Missing or ambiguous projects and checks stop safely before rerun.

# Changelog

## 1.9.129 (Horizon) — Download final-size framed images
- Image search downloads now use the final crop: Landing 1400 × 500px, Blog 1000 × 400px. The Save button waits for framing and keeps the file at or below 990 KB.


## 1.9.128 (Horizon) — Enforce Landing image dimensions and file-size limit
- Landing images are cropped to exactly 1400 × 500px. Every processed image is compressed below 990 KB; image sources above 1920px are resized proportionally before framing.


## 1.9.127 (Horizon) — Respect WordPress image dimension limit
- Resize images proportionally when either dimension exceeds 1920px, even when the file is already under 990 KB. Preserve the existing crop/framing workflow and compression limit.


## 1.9.126 (Horizon) — Match Blog to the Landing workflow
- Reordered Blog review to follow the Landing sequence: Google Doc import, CTA code, title and slug, Category/Author, image, SEO/content, links, preview, then Hub Code.
- Reused Landing Page form and CTA preview styling in the Blog panel; author selection remains matched from the website domain.
- Restored the prior image-crop shortcut behavior after backing out the most recent fixed-output-size change.


## 1.9.86 (Horizon) — Strip escaped Docs comments and show Blog Hub Code
- Strip complete Google Docs `docos-*` comment threads before parsing, including when comment markup is HTML-escaped; Hub/Landing/Comparison and Blog parsers both handle it.
- Blog Hub page Linking Code is now generated and shown as soon as a Blog draft is imported, without requiring Generate Preview first.

## 1.9.85 (Horizon) — Default to Cloudinary and title-based image alt text
- Cloudinary is now the first/default image library for Landing and Blog image searches.
- The image Alt Text defaults to the page/post title, while remaining editable; WordPress upload fallbacks also prefer the title.

## 1.9.84 (Horizon) — Check fixed Hub URLs
- After preview generation, automatically check the generated button URLs for Service, Research, and Finance Hub pages against the configured website.
- Confirmed 404s and redirects are highlighted as errors with the checked URL and final destination; working links are green and blocked/unconfirmed checks remain warnings.

## 1.9.83 (Horizon) — Drag to adjust selected image framing
- Drag the finished Landing or Blog image preview vertically to set the crop position; the framing slider updates at the same time.

## 1.9.82 (Horizon) — Exclude Google Docs comment sidebar markup
- Hub, Landing, Comparison, and Blog parsers now remove Google Docs `docos-*` comment-thread UI before reading content, disclaimers, or button links.
- This prevents comments such as source notes and reviewer replies from being copied into WordPress content when the Google Docs HTML includes its comment panel.

## 1.9.81 (Horizon) — Adjust selected image framing and remove confirmed broken external links
- Selected Landing and Blog images now have vertical framing and crop-zoom controls; the adjusted crop is what is saved and uploaded to WordPress.
- External article links are checked during content review. Confirmed HTTP 404 links are removed while preserving their text, and shown in red with the URL; blocked/unconfirmed URLs are kept.
- Blog Internal Linking suggestions remain directly below the Google Doc import card.

## 1.9.80 (Horizon) — Put Blog internal links under the Doc import
- Moved the Blog internal-link suggestions directly below the Google Doc import card so they are visible before the content review area.
- The existing sitemap-backed checks, suggestions, and approved-link insertion remain connected to the Blog content.

## 1.9.79 (Horizon) — Add Blog Generate Preview and Hub Code
- Blog review now has a Generate Preview step matching Landing, with editable button classes/URL and the generated title-link anchor ready to copy.
- Blog Hub Code uses the published permalink when known, otherwise the post slug as a root-relative path.

## 1.9.78 (Horizon) — Generate Hub Code for Blog tickets
- Blog tickets now show and copy Hub Code in the dashboard, using the post title and actual published URL when available, or `/<slug>/` as the preview fallback.
- Blog Hub links no longer inherit a page parent path; Landing/Comparison continue to include their real parent path.

## 1.9.77 (Horizon) — Make the Blog Hub button automatic and align the Blog panel
- Blogs add the site's best matching Research/Hub page as a Landing-style CTA during import; the bulk review/import path uses the same relative URL and button markup.
- CTA edits are saved before WordPress opens, so the newly added Hub button is included in the post.
- Blog form cards and controls now follow the Landing page's form styling and hierarchy, with a reload control for the site's page list.

## 1.9.76 (Horizon) — Keep Google Doc imports within one tab
- Default Blog and Hub/page exports to Google Docs’ first tab (`t.0`) when the URL has no tab ID.
- Continue honoring an explicit `?tab=t.…` link, preventing content and Disclaimer sections from later tabs entering the imported page.

## 1.9.75 (Horizon) — Remove Landing image row padding
- Set the Landing page image row padding to 0% so the image no longer has the extra 2% inset.
- Keep the separate Landing content row spacing unchanged.

## 1.9.74 (Horizon) — Add a Hub CTA to Blog posts
- Fetch the site's WordPress pages in the Blog panel and Bulk review; offer Research/Hub pages as destinations.
- Add the selected Hub page as `<a class="button primary-button" href="/relative-path/">Page title</a>`, matching the Landing page Hub-link format.
- Keep the Hub CTA in the editable Blog button markup so it is reviewed, checked, saved, and sent to WordPress with the post.

## 1.9.73 (Horizon) — Filter plain-text Google Docs comment replies
- Remove unanchored editorial notes such as “Just saw it here”, “Can remove”, and standalone “Thank you” replies from Blog and page content.
- Keep normal body text and continue filtering structural Google Docs comment markers across all supported parsers.

## 1.9.72 (Horizon) — Make the Blog CTA box editable
- Remove the read-only lock from the Blog Button Code / CTA field in the extension popup.
- Save edits to the queued Blog draft, refresh the button preview, and automatically recheck destinations.
- Preserve the user-selected article content while replacing CTA links in the queued post.

## 1.9.71 (Horizon) — Edit Blog CTA destinations in review
- Show each imported Blog CTA as editable button text and destination URL fields in the Bulk review screen.
- Automatically refresh button URL checks when a CTA is edited; add and remove CTA buttons without editing HTML.
- Keep an advanced HTML editor available and save the edited CTA markup with the review and draft.

## 1.9.70 (Horizon) — Build publishing payloads privately and fix Blog authors
- Move page and Blog template/content payload generation to the authenticated Vercel API; keep Salesforce, Google Docs access, images, and WordPress draft creation in the extension.
- Exclude page template generators from the installable extension package.
- Improve Blog author matching for compact WordPress slugs such as `championcadillac_author` on domains such as `championjccadillac.com`.
- Log whether the matched author was actually selected in Classic Editor or assigned in Gutenberg.

## 1.9.61 (Horizon) — Verify button URLs on the private server
- Send Button Code and its dealer website to the authenticated Vercel endpoint for HTTP status and redirect checks.
- Keep the extension's local checker as a fallback if the private endpoint cannot be reached.
- Do not request external button domains from Vercel; label those links as not checked by the private server.

## 1.9.60 (Horizon) — Keep ticket edit details visible
- Keep the Review / edit ticket details section open after applying a Salesforce ticket; users can still collapse it manually.
- Preserve the per-ticket auto-save and Group 1 correction stability added in 1.9.59.

## 1.9.59 (Horizon) — Save Salesforce review edits
- Keep a manually corrected Group 1 value and task type stable when Salesforce lookup updates arrive.
- Auto-save ticket-specific Google Doc, website, WordPress admin URL, Group 1, and task type edits for the current browser session.
- Collapse ticket review fields after Apply; reopen them from “Review / edit ticket details” when a correction is needed.

## 1.9.58 (Horizon) — Move Google Doc parsing to the private Vercel API
- Run Hub/Landing/Comparison/VRP and Blog Google Doc parsing on the Vercel server, using the same parser source from the private repository.
- Store the server URL and owner access key in local extension settings; do not embed the key in the extension package.
- Exclude parser JavaScript and its offscreen document from the installable extension build.

## 1.9.57 (Horizon) — Exclude plain-text Google Doc comment notes
- Remove the two unanchored J.D. Power reliability comment lines from imported content in both page and Blog parsing.
- Keep normal disclaimer text and the existing Google Docs comment-anchor cleanup.

## 1.9.56 (Horizon) — Keep downloaded images under 990 KB
- Compress Dealer Inspire and Cloudinary images over 990 KB before storing them, saving them to Downloads, or uploading them to WordPress.
- Reduce image quality first and resize only when needed; preserve source-dimension checks and use the compressed file for local downloads.

## 1.9.55 (Horizon) — Filter wrapped Google Docs comment definitions
- Detect standalone comment-definition anchors anywhere inside a Google Docs paragraph, including formatting wrappers.
- Apply the cleanup in both shared page parsing (Hub, Landing, Comparison, VRP) and Blog parsing; keep real paragraph text around in-text markers.

## 1.9.54 (Horizon) — Improve Blog image, CTA review, and author matching
- Refresh the Blog image picker layout while keeping its existing search and download flow.
- Keep CTA review visible, render imported links as button previews, and show automatic URL-check results with a recheck action.
- Match WordPress authors by multiple meaningful name parts in the dealer domain (e.g. championjccadillac.com → Champion Cadillac).

## 1.9.53 (Horizon) — Use the adjacent tab for Salesforce lookup
- Open Salesforce in a new active tab immediately after the current tab instead of a separate helper window.
- Keep the tab open, navigate to the dealer website after reading Salesforce, and capture the final URL after redirects.
- Preserve Bulk batch helper-window behavior so it can reuse the Salesforce session between tickets.

## 1.9.52 (Horizon) — Temporarily pause full auto-run
- Comment out the Run everything automatically controls and its module entry point; retain the UI and implementation for later restoration.

## 1.9.51 (Horizon) — Temporarily hide the Time Log panel
- Comment out the Time Log panel markup while retaining its implementation and saved timing data.

## 1.9.50 (Horizon) — Simplify dashboard header actions
- Replace filled and outlined action buttons with clean, flat text controls and small monochrome icons.

## 1.9.49 (Horizon) — Align dashboard header actions
- Place Bulk dashboard and Clear all on opposite ends of the dashboard header row, aligned with the content cards.

## 1.9.48 (Horizon) — Give top actions a deliberate hierarchy
- Make Bulk dashboard the monochrome primary action and Clear all the quiet secondary action, with matched sizing and restrained interaction states.

## 1.9.47 (Horizon) — Polish the top action buttons
- Refine Bulk dashboard and Clear all with monochrome icons, spacing, and hover/focus states.

## 1.9.46 (Horizon) — Remove oversized header border
- Remove the empty bordered header and place Bulk dashboard and Clear all together in a compact controls row.

## 1.9.45 (Horizon) — Discreet extension name and clearer controls
- Rename the extension to Content Studio.
- Add a monochrome Bulk dashboard marker and refine the Clear all button.

## 1.9.44 (Horizon) — Compact the blank header
- Remove the empty header placeholder and reduce the header to a slim row around Clear all.

## 1.9.43 (Horizon) — Remove visible brand header text
- Remove the CARS.COM label, automation tool heading, and feature subtitle from the extension header.
- Make only the header and its Clear all button black and white; leave the rest of the UI unchanged.

## 1.9.42 (Horizon) — Preview and apply redirected dealer websites
- Automatically resolve redirects for the Salesforce Website field and highlight the final destination.
- Add a Use final URL action that updates the website and derived WordPress admin URL before applying the ticket.
- Reuse the Bulk redirect resolver for consistent redirect behavior.

## 1.9.41 (Horizon) — Auto-check CTA links and flag redirects
- Automatically check Landing/Comparison CTA URLs after Doc import, code edits, and website URL edits; remove the manual check button.
- Mark redirects red as errors, even when the final destination responds HTTP 200. The shared checker also applies this status in Bulk review.
- Files: bulk/pipeline.js, hub_popup.js, popup.html, manifest.json

## 1.9.40 (Horizon) — Show and verify Blog CTA URLs
- Show the Google Doc Button Code / CTA in the Blog review and check its links with the Bulk URL checker; 404/error URLs are red and working URLs are green.
- Keep the Blog code review collapsed until needed to reduce panel height.
- Files: blog_popup.js, popup.html, premium.css, manifest.json

## 1.9.39 (Horizon) — Year-ranked Cloudinary images and CTA checks in the side panel
- Prioritize Cloudinary assets whose visible filename contains the requested model year; try year + make/model prefixes before broad filename fallback.
- Keep Cloudinary search in the side panel without opening a separate browser tab.
- Show imported Button Code / CTA in the main extension, allow edits, and reuse the Bulk URL checker; working URLs render green and HTTP errors such as 404 render red.
- Files: images/img_background.js, popup.html, hub_popup.js, premium.css, manifest.json


## 1.9.38 (Horizon) — Open the selected Cloudinary collection search
- When Cloudinary is selected, open/reuse the public collection tab with its `q={"freeText":"…"}` search state for direct visual inspection; keep Dealer Inspire search URLs exclusive to the Dealer Inspire option.
- Continue retrieving candidates through the same free-text collection search API for the picker and image download flow.
- Files: images/img_background.js, manifest.json

## 1.9.37 (Horizon) — Match Cloudinary's collection search box
- Use the same quoted free-text prefix expression generated by the Cloudinary collection UI (for example, `"2026 hyundai*"`) as the primary search.
- Keep the filename term fallback for longer queries with no direct free-text results.
- Verified the visible UI expression returns the Hyundai Elantra assets from the public collection.
- Files: images/img_background.js, manifest.json

## 1.9.36 (Horizon) — Fix Cloudinary searches for ticket titles
- Search useful filename terms with OR and rank matching assets locally; stopwords in editorial titles no longer cause zero results from an all-terms AND query.
- Reproduced the old query against the public collection (0 results) and the corrected query (49 results, including the exact Hyundai Elantra images).
- Files: images/img_background.js, manifest.json

## 1.9.35 (Horizon) — Add Cloudinary image library option
- Add Cloudinary Creative Image Library as an optional source for Landing/Comparison banner images and Blog images; Dealer Inspire remains the default source.
- Search the public Cloudinary stock collection by image filename, show selectable image candidates, and deliver resized 1400×500 banners or 1000×400 blog images through the existing image workflow.
- Files: images/img_background.js, images/img_popup.js, popup.html, manifest.json

## 1.9.34 (Horizon) — Retry failed WordPress drafts
- Add a Draft again action for tickets with a saved draft, draft failure, or visible error; it retries directly without re-approving.
- Keep the action disabled when page checks fail or a draft is already running; existing-draft confirmation still warns about creating another page.
- Files: bulk/bulk.js, manifest.json

## 1.9.33 (Horizon) — Hide Published tickets after five minutes
- Show a Published ticket for five minutes from its WordPress publish timestamp, then hide it from the dashboard unless its search fields match the query.
- The Show closed / done toggle and status filters no longer reveal old Published tickets; the Published status filter was removed.
- Files: bulk/bulk.js, bulk/bulk.html, hub_background.js, manifest.json

## 1.9.32 (Horizon) — Use the page path in Hub Code
- Build Hub Code with only the relative path, never the website domain.
- Prefer the actual Published URL path when available; otherwise append the ticket page slug to its selected parent permalink so the anchor targets the ticket page instead of the parent page.
- Files: bulk/bulk.js, manifest.json

## 1.9.31 (Horizon) — Search completed tickets
- Completed tickets stay hidden from the default list, but appear when their ticket number, website, account, title, or subject matches the search; matching completed details can be opened without enabling Show completed.
- Files: bulk/bulk.js, manifest.json

## 1.9.30 (Horizon) — Hide completed tickets by default
- Automatically hide Published, Complete, Completed, Done, and Closed tickets from the default dashboard and clear their open detail panel.
- Add a Show completed toggle and status filters so completed rows can be reviewed again; retain their sheet records.
- Files: bulk/bulk.html, bulk/bulk.js, manifest.json

## 1.9.29 (Horizon) — Ticket detail summary and reliable type selection
- Fix the Type dropdown reset: opening it no longer triggers the detail renderer/table refresh that closed the native selector.
- Log page-type change failures in the extension console and keep the error visible in the dashboard toast.
- Add a premium ticket overview below the list with Ticket Number, editable Type, Account Name, Website, Subject, editable Parent Page, Status, Draft URL, and Copy Hub Code.
- Files: bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.9.28 (Horizon) — Keep the page-type selector usable and fetch published URLs
- Clicking a ticket's Type selector now opens that ticket's full review details below without rebuilding the table or closing the selector.
- Remove manual Published URL entry. The dashboard checks saved WordPress post IDs on connection, focus, and periodically; after WordPress reports `publish`, it stores the live permalink in the final table column and sheet.
- Files: bulk/bulk.js, hub_background.js, manifest.json

## 1.9.27 (Horizon) — Editable page type and Hub pages in bulk drafts
- Add a page-type selector to each ticket row. Switching to Landing, Comparison, Blog, or VRP reimports the saved Google Doc and rebuilds the package without running Salesforce again.
- Add Service & Parts, Make Research, and Finance & Insurance Hub templates to the bulk review and WordPress draft queue.
- Keep Hub template metadata, content stats, and the selected WordPress parent in the saved ticket package.
- Files: bulk/pipeline.js, bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.9.26 (Horizon) — Published URL column at the end of the ticket table
- Add a persisted Published URL as the last dashboard column; add/edit the public URL after manually publishing and mark the ticket Published.
- Add Published URL to the sheet bridge headers (Code.gs v2.1).
- Files: bulk/bulk.html, bulk/bulk.css, bulk/bulk.js, bulk/sheet.js, bulk/pipeline.js, apps-script/Code.gs, manifest.json

## 1.9.25 (Horizon) — Make Hub Code href absolute
- Copy Hub Code now uses the selected parent's full WordPress permalink; if WordPress did not return a link, it builds an absolute URL from the dealer website and page path.
- Files: bulk/bulk.js, manifest.json

## 1.9.24 (Horizon) — Show website redirect destinations before changing the target
- Probe the Salesforce website URL for HTTP redirects and show the final destination highlighted in the Website cell.
- Add a Use this URL action; the destination is applied only after review, then WordPress pages/categories and CTA checks refresh for that site.
- Persist redirect details in the saved ticket package.
- Files: bulk/pipeline.js, bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.9.23 (Horizon) — Keep Website cell stable for double-click editing
- Avoid re-rendering the ticket table between clicks on the Website cell, and add a visible Edit button to open the inline URL editor directly.
- Files: bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.9.22 (Horizon) — Edit dealer website from the bulk table
- Double-click a Website cell to edit it inline; save with Enter or by leaving the field, cancel with Escape.
- Update the WordPress admin target, load the new site's pages/categories, and recheck CTA URLs without re-running Salesforce.
- Files: bulk/bulk.js, bulk/bulk.css, bulk/pipeline.js, manifest.json

## 1.9.21 (Horizon) — Hub Code follows the selected parent URL
- When a Parent Page is selected, the Hub Code anchor now points to that dealer site's fetched WordPress page URL (including hierarchical paths); otherwise it uses the page slug as before.
- Files: bulk/bulk.js, bulk/pipeline.js, manifest.json

## 1.9.20 (Horizon) — Recover malformed CTA hrefs from Google Docs
- If Google Docs corrupts a button href with escaped span markup, recover the actual relative/absolute URL and button label from the anchor for Blog and page publishing.
- Files: blog_parser.js, hub_parser.js, manifest.json

## 1.9.19 (Horizon) — Dealer-site parent page selection
- Fetch WordPress pages from each ticket's dealer site and populate the Parent Page selector with that site's page titles.
- Auto-select exact New / Used VRP parents from the Subject and page title; match existing Research, Service, and Finance hub parent titles when available.
- Keep the Blog Category selector beside Parent Page, with the website's Features category suggested by default.
- Files: bulk/pipeline.js, bulk/bulk.js, manifest.json

## 1.9.18 (Horizon) — Extract escaped CTA blocks and select Blog categories
- Parse Google Doc button HTML even when Docs exports it escaped or split across multiline code, in both Blog and page parsers.
- Fetch each Blog website's WordPress categories into a dropdown beside Parent Page; suggest the matching Doc category or Features category and save the selection with the ticket for draft creation.
- Files: blog_parser.js, hub_parser.js, bulk/bulk.html, bulk/bulk.css, bulk/bulk.js, bulk/pipeline.js, blog_background.js, manifest.json

## 1.9.17 (Horizon) — Show Salesforce fetch errors in bulk review
- Display the saved fetch error / fallback details in the selected ticket's review panel so Salesforce search failures are diagnosable.
- Files: bulk/bulk.js, manifest.json

Newest first. Format: **version (zip)** — what changed → files touched.

## 1.9.69 (Horizon) — Strip plain-text Doc comment from article
- Exclude the Google Docs editorial note “Requested, so included once” when it is exported as a plain paragraph without comment anchor markup.
- Apply the cleanup in both Hub/page and Blog parsers so the comment cannot be published in any template.
- Files: src/hub_parser.js, src/blog_parser.js, src/manifest.json

## 1.9.68 (Horizon) — Keep connection settings on Clear all
- Clear all now preserves Bulk dashboard settings, including the private Vercel URL/access key and sheet connection, while clearing temporary ticket, image, form, and session data.
- Files: src/clear_all.js, src/manifest.json

## 1.9.67 (Horizon) — Normalize image choice cards
- Keep Cloudinary and Dealer Inspire image candidates in equal-width, shrink-safe grid cards with consistent thumbnail height and readable, two-line filenames.
- Display filenames with spaces instead of underscores/hyphens while retaining the original image title for selection/download.
- Files: src/images/img_popup.js, src/popup.html, src/blog_popup.html, src/premium.css, src/blog_popup.css, src/manifest.json

## 1.9.66 (Horizon) — Check blocked links from the user's browser
- If the private server gets an inconclusive 401/403/rate-limit/server response, retry the URL from the extension's browser context. Prefer a local success or confirmed local error; preserve an unconfirmed warning when Chrome cannot confirm either way.
- This covers Hub, Blog, Landing, Comparison, and Bulk button checks through their shared verifier.
- Files: src/bulk/pipeline.js, src/manifest.json

## 1.9.65 (Horizon) — Retry button checks blocked by HEAD
- Use a browser-like request header for button URL checks and retry GET when HEAD receives 401/403/405/501, since some dealership sites block HEAD while serving the page normally.
- A remaining 403 stays “could not be confirmed”; it is never presented as proof the URL is broken.
- Files: server/button-checker.js, src/manifest.json

## 1.9.64 (Horizon) — Treat blocked button checks as unconfirmed
- HTTP 401, 403, 408, 429, 5xx, and network failures no longer label a button as broken; report them as unconfirmed, with a specific reason for common blocked responses.
- Keep confirmed broken HTTP responses and redirects as errors, and show separate counts for broken vs. unconfirmed links in the Hub CTA status.
- Files: server/button-checker.js, src/bulk/pipeline.js, src/hub_popup.js, src/manifest.json

## 1.9.63 (Horizon) — Public published-page verification
- After the dashboard saves a Published URL, verify its HTTP response, redirect destination, public HTML H1, expected title and canonical host through an authenticated Vercel endpoint.
- The server follows a limited redirect chain, rejects non-public/private hosts at each hop, and caps the fetched HTML at 2 MB. It receives only the public URL and page title, never WordPress cookies or credentials.
- Files: api/verify-published.js, server/published-checker.js, server/button-checker.js, src/core/private_api.js, src/bulk/bulk.js, vercel.json, src/manifest.json

## 1.9.62 (Horizon) — Private server content QA
- Add authenticated `/api/qa` to check reviewed payloads server-side for required metadata, image alt text, duplicate links, unresolved placeholders, and VRP heading structure.
- Bulk review adds server QA results while retaining existing local checks if the server is unavailable; only publishing fields/content are sent, never ticket IDs, account names, or WordPress credentials.
- Files: api/qa.js, server/qa-service.js, src/core/private_api.js, src/bulk/bulk.js, src/manifest.json

## 1.9.16 (Horizon) — Bulk Blog review and draft saving
- Fetch Blog Google Docs into an isolated bulk package, review/edit title, slug, meta, CTA and article content, then queue the existing WordPress Blog flow to auto-save a draft.
- Blog fetches show actionable checks and Blog drafts return edit/preview URLs and save results to the dashboard.
- Add Salesforce Subject as a visible ticket-table column.
- Files: blog_background.js, bulk/bulk.html, bulk/bulk.css, bulk/bulk.js, bulk/pipeline.js, manifest.json


## 1.9.15 (Horizon) — Reliable Salesforce ticket search fallback
- If the trusted search cannot open its suggestion and presses Enter, navigate to Salesforce's canonical results URL before reading results; do not start a second search on the transitional page.
- Match result links by exact ticket-number token across visible text and accessible labels, rather than requiring the link text to be only the ticket number.
- Files: salesforce/sf_background.js, salesforce/sf_page.js, manifest.json


## 1.9.14 (Horizon) — Retry Salesforce Details reads after transient frame reloads
- Salesforce ticket reads now target the top frame explicitly and retry twice when Lightning removes frame 0 while switching/rendering the Details tab. Other script errors still fail with their original reason.
- Files: salesforce/sf_background.js, manifest.json


## 1.9.13 (Horizon) — Use only Google Doc CTAs and recheck edited button URLs
- Bulk Landing / Comparison drafts no longer invent fallback Learn More / Inventory buttons when the Google Doc has no CTA code.
- Button Code / CTA in review is the source of truth for all page types; content-body button markup is stripped before rebuilding the page.
- Editing Button Code runs URL status checks immediately, including pasted HTML-escaped code; malformed CTA code is surfaced as an error.
- Parent logic retained: VRP parent is selected from exact New / Used title matches; Landing / Comparison uses the table's explicit parent when set, otherwise a dealer-aware Page Attributes match is picked during WordPress fill.
- Files: bulk/pipeline.js, bulk/bulk.js, manifest.json


## 1.9.12 (Horizon) — Save the actual WordPress parent selection
- Return the parent WordPress actually selected with the draft result, then save it to the table row and page package so the Parent Page dropdown shows the real selection.
- Files: hub_background.js, bulk/bulk.js, manifest.json

## 1.9.11 (Horizon) — Keep the Parent Page selector interactive
- Prevent table row selection from rerendering the table when the inline Parent Page selector is clicked.
- Files: bulk/bulk.js, manifest.json

## 1.9.10 (Horizon) — Show Account and editable Parent Page; prevent hidden-record reuse
- Add Account before Website and an inline Parent Page selector to the bulk table; parent edits save immediately and update the draft package.
- Remove whole-page Salesforce CDP fallback data assignment because it can read hidden previous records; use only visible active-record fields and exact search results.
- Files: bulk/bulk.html, bulk/bulk.js, bulk/bulk.css, salesforce/sf_background.js, salesforce/sf_page.js, manifest.json

## 1.9.9 (Horizon) — Read Salesforce fields from the active record only
- Ignore hidden/stale Salesforce field values when reading Account, Subject and Website, so a previously visited record left in Lightning's page tree cannot supply another ticket's data.
- Files: salesforce/sf_page.js, manifest.json

## 1.9.8 (Horizon) — Prevent slow Salesforce lookups from crossing ticket boundaries
- Do not reset or start a second Salesforce lookup while the previous one is still running; reject any returned state whose ticket differs from the requested ticket.
- Clear old page fields when a ticket is fetched again so unsupported task types or import failures cannot keep an old page title/content in the dashboard row.
- Files: bulk/pipeline.js, manifest.json

## 1.9.7 (Horizon) — Review CTAs in content and isolate Salesforce ticket searches
- Show the composed CTA buttons inside the editable Content review so they are included in the WordPress draft; keep numbered page-status checks beside Button Code / CTA.
- Clear Salesforce global search before each ticket and ignore the previous ticket URL while waiting for the newly selected record, preventing duplicate searches and cross-ticket data reuse.
- Files: bulk/bulk.js, pages/landing.js, pages/comparison.js, salesforce/sf_search.js, manifest.json

## 1.9.5 (Horizon) — Verify Google Doc CTA targets
- Resolve each Button Code / CTA href against the dealer site and show the HTTP status in review Checks. Broken HTTP links block draft creation; network failures are shown as warnings.
- Re-check links when Button Code is edited or a replacement Doc is fetched.
- Files: links/il_core.js, bulk/pipeline.js, bulk/bulk.js, manifest.json

## 1.9.4 (Horizon) — Upgrade dealer website URLs to HTTPS
- Normalize dealer URLs read from Salesforce to HTTPS before deriving WordPress admin URLs and running site lookups.
- Files: salesforce/sf_background.js, manifest.json

## 1.9.3 (Horizon) — Keep Salesforce lookup in the background
- Run Salesforce in its helper window without bringing that window to the foreground; the current dashboard/work stays focused.
- If Salesforce needs login, leave the helper behind the current window and show a clear message.
- Files: salesforce/sf_background.js, manifest.json

## 1.9.2 (Horizon) — Copy CTA anchor from ticket list
- Add Copy Hub Code between Draft URL and Checks; copies a page-title anchor using the ticket's slug and title.
- Reduce the Button Code / CTA review box height.
- Files: bulk/bulk.html, bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.9.1 (Horizon) — Match the existing internal-link review panel
- Move internal-link suggestions directly below the Google Doc preview and reuse the extension's full panel: sitemap loading/pages list, verified status badges, editable URLs, adjustable anchor text, and 7-at-a-time suggestions.
- Applying selected links updates the editable content; saving review carries those links into the WordPress draft package.
- Files: bulk/bulk.html, bulk/bulk.css, bulk/bulk.js, links/il_popup.js, manifest.json

## 1.9.0 (Horizon) — Internal linking in bulk review
- Add sitemap-based internal-link opportunities to bulk ticket review, with 7 suggestions shown at a time, more-options paging, manual sitemap URL support, and selective apply.
- Save applied links into the editable content and regenerated Landing / Comparison draft section so reviewed links reach WordPress.
- Files: bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.8.9 (Horizon) — Keep dealer-aware parent selection in bulk drafts
- When a bulk Landing / Comparison package has no explicit parent, auto-select a matching dealer/research parent from WordPress Page Attributes; report when none is available.
- Preserve the existing exact New / Used VRP parent rules.
- Files: hub_background.js, manifest.json

## 1.8.8 (Horizon) — Hub code and clearer Doc button
- Add a Copy Hub Code action and expandable JSON view for the generated Hub page package in ticket review.
- Style Open full Doc as a prominent, keyboard-accessible button.
- Files: bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.8.7 (Horizon) — Show draft links on ticket rows
- Refresh the ticket list with the saved WordPress Draft URL and Preview URL as soon as each queued draft completes.
- Files: bulk/bulk.html, bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.8.6 (Horizon) — Keep the empty banner image row
- Landing / Comparison bulk drafts now include their blank image row, while suppressing any old Image Library image; the image can be added later in WordPress.
- Files: hub_background.js, manifest.json

## 1.8.5 (Horizon) — Keep reviewing while drafts run
- Queue one-click approvals and run the WordPress editor in an inactive tab; the dashboard returns immediately so other tickets can be reviewed while queued drafts finish.
- Files: bulk/bulk.js, win_util.js, hub_background.js, manifest.json

## 1.8.4 (Horizon) — Upgrade already-fetched Landing tickets
- Convert saved Landing / Comparison packages into image-free draft packages in the review screen, without repeating Salesforce fetch.
- Files: bulk/bulk.js, manifest.json

## 1.8.3 (Horizon) — Landing and Comparison drafts without an image
- Allow Landing and Comparison tickets to build and save WordPress drafts from the review dashboard without a banner image; the image row is omitted so it can be added later. Group 1 uses the contact form; other tickets get the Blog Feed.
- Save the draft only after the WordPress page checks pass; never publish.
- Files: bulk/pipeline.js, bulk/bulk.js, hub_background.js, manifest.json

## 1.8.2 (Horizon) — Force tall, independently scrollable review panes
- Set the Google Doc and editable content panes to a clearly visible 720px height with their own scrollbars.
- Files: bulk/bulk.css, manifest.json

## 1.8.1 (Horizon) — Taller scrollable review panes
- Increase the Google Doc and editable content pane height, keep scrolling inside each pane, and add an Open full Doc link for long documents.
- Files: bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.8.0 (Horizon) — Approve and save a draft from review
- Combine approval and the existing WordPress draft flow into one review action; the extension side panel is not needed. The WordPress editor tab is used to save the draft.
- Files: bulk/bulk.js, manifest.json

## 1.7.9 (Horizon) — Button Code review and larger Doc preview
- Show imported Button Code / CTA HTML in the review fields and save edits with the ticket content.
- Give the Google Doc preview more width and height for easier comparison.
- Files: bulk/bulk.js, bulk/bulk.css, bulk/pipeline.js, manifest.json

## 1.7.8 (Horizon) — Review fields beside the Google Doc
- Move title, slug, meta title, and meta description into the right side of the side-by-side Google Doc review; editable page content stays below those fields.
- Files: bulk/bulk.js, bulk/bulk.css, manifest.json

## 1.7.7 (Horizon) — Fetch a replacement Doc without Salesforce
- The review button imports the entered Google Doc directly, updates the comparison and draft content, and saves it to the sheet without looking up Salesforce again. Pressing Enter in the Doc URL does the same.
- Files: bulk/bulk.js, bulk/pipeline.js, manifest.json

## 1.7.6 (Horizon) — Ticket list first, review below
- Fixes the replacement Doc URL re-import error by passing the override through the ticket fetch options.
- Uses a full-width ticket workspace with the selected review below it, and keeps imported preview text readable instead of carrying yellow text highlighting.
- Files: bulk/pipeline.js, bulk/bulk.css, bulk/bulk.js, manifest.json

## 1.7.5 (Horizon) — Edit, compare, and preview drafts in the dashboard
- Review imported content beside its Google Doc, replace the Doc URL and re-import, edit content/title/slug/meta in place, and save changes back to the sheet for drafting.
- Show the saved WordPress preview beneath the review workspace when the preview URL is available.
- Files: bulk/bulk.js, bulk/bulk.css, bulk/pipeline.js, manifest.json

## 1.7.4 (Horizon) — Consolidated bulk build and publishing fixes
- Keeps the Horizon bulk dashboard and Google Sheets bridge while bringing in newer sitemap discovery/manual sitemap and manual page editing controls, expanded internal linking suggestions, blog bottom feed and Group 1 contact form behavior, and robust CTA/Button Code extraction.
- Preserves Google Docs comment cleanup in imported content and metadata, and the existing single VRP content wrapper.
- Files: vrp_pages.js, popup.html, hub_popup.js, hub_parser.js, blog_parser.js, links/, manifest.json

## 1.7.3 (Horizon) — Approve → draft by itself → you review and publish
- **Auto-draft approved** (checkbox in the Bulk dashboard): every ticket you Approve is filled in WordPress and saved as a DRAFT automatically, one after another, with the page checks as the gate. Nothing is ever published by the extension. **Open drafts** opens every saved draft in tabs; **Copy draft links** copies ticket · title · draft link. Filter the list by "Draft saved" to see only those.
- Connecting to an old Apps Script URL (the previous script, not Code.gs v2) now says so, instead of showing "Connected · undefined · undefined".
-> `bulk/bulk.js`, `bulk/bulk.html`, `bulk/bulk.css`, `bulk/sheet.js`, `manifest.json`

## 1.7.2 (Horizon) — Doc comment markers cleaned everywhere; VRP content wrapper
- **Google Docs comment markers** ("[a]" links to #cmntN / cmnt_refN) are now cut out of the title, meta title, meta description, slug and every other imported value — not only the body. Comment-definition lines ("[a] the writer's comment…") no longer enter the metadata. Page parser and blog parser.
- **VRP content wrapper:** the Lightning VRP SEO Content is wrapped in `<div style="margin-right: auto; margin-left: auto; max-width:1175px;"> … </div>`, in the preview and in the WordPress editor (side panel, Bulk dashboard, Copy HTML). It is never wrapped twice.
-> `hub_parser.js`, `blog_parser.js`, `pages/landing.js`, `manifest.json`

## 1.7.1 (Horizon) — Bulk dashboard: Draft button explains itself
- When "Draft in WordPress" is grey, the detail panel now says exactly why (not a VRP page, a failed check with its detail, page data missing from the sheet, already running). A problem during Draft stays on screen as "Last problem" instead of disappearing after a few seconds.
-> `bulk/bulk.js`, `manifest.json`

## 1.7.0 (Horizon) — Bulk tickets → Google Sheet → dashboard → Draft
- **Bulk dashboard** (button at the top of the side panel, opens its own tab): paste up to 30 ticket numbers → each one is read from Salesforce, its Google Doc is imported, the page is built the same way as in the side panel, checked, and saved to the Google Sheet (every metric: type, site, title, slug, meta title / description with lengths, template, parent, word / H2 / link counts, checks, warnings, seconds per step, who ran it). Nothing is sent to WordPress at this stage.
- **Review:** the list shows status and checks; click a ticket for the full page in proper format — title, slug, meta title and description (with the 60 / 160 limits), template, parent, the content as a preview or HTML, every check and warning. Approve, re-fetch, copy any field.
- **Draft in WordPress (VRP pages):** fills the page, runs the page check and saves it as a **DRAFT** only if every check passed (never Publish). The draft link, preview link and time go back into the Sheet. "Draft selected" does several tickets one after another.
- **Sheet bridge v2** (`apps-script/Code.gs`): one token per person (revocable), tabs Tickets / Content / History, content stored in pieces so long pages fit, formula-safe cells, nothing secret in the file. A save that cannot reach the sheet is kept on the computer and sent later.
- Landing / Comparison tickets are fetched, checked and saved too, but their Draft button is VRP-only for now (they need the banner image step); Blog and Hub tickets only save the ticket details.
-> `bulk/` (new: bulk.html, bulk.css, bulk.js, pipeline.js, sheet.js), `bulk_open.js` (new), `hub_background.js`, `popup.html`, `manifest.json`, `apps-script/Code.gs` (new)

## 1.6.67 (Aurora) — Auto-update from the shared folder
- Teammates load the built folder once; after that every new build reloads the extension by itself. The build writes `build.json` (version + a hash of every file) last; the extension checks it every 5 minutes, confirms that every file on disk matches (so a half-synced folder is never loaded), and reloads when it is idle. If the side panel is open or a fill is running it waits and shows an "Update now" bar instead, so typed form values are never lost by surprise.
- Nothing changes when the extension is loaded straight from the source folder (there is no `build.json`).
-> `updater.js`, `update_banner.js`, `background.js`, `popup.html`, `manifest.json` (+ `alarms` permission)

## 1.6.66 (Aurora) — VRP Enhancement: new page in the Lightning template
- **VRP Enhancement ticket → new page:** the ticket subject says new or used vehicles; the parent page is picked from the site's Page Attributes. Used: Used Vehicles → Pre-Owned Vehicles → Used Inventory → Pre-Owned Inventory. New: New Vehicles → New Inventory. Exact names only (a "... Specials" page is never taken); if none exists the parent stays empty and the log / page check says to choose it by hand.
- Page template **Lightning**; title, slug, meta title and meta description come from the Google Doc; the content goes into **Lightning VRP SEO Content**. The doc's H1 becomes the first H2, the rest of the content and the reviewed internal links stay as they are. A real disclaimer under the label is kept at the end; a blank one is dropped. No banner image, no CTA buttons, no blog row.
- **Update existing page** (pick the page from the sitemap): only Lightning VRP SEO Content, meta title and meta description are changed.
- **VRP mode can no longer stick:** it follows the Publishing Type dropdown only, so a normal Landing / Comparison page after a VRP ticket does not get the Lightning template. The Landing option is no longer hidden while VRP is selected.
- Disclaimer paragraphs are no longer wrapped in `<small>` (all page types).
-> `salesforce/sf_classify.js`, `salesforce/sf_popup.js`, `autorun_popup.js`, `hub_popup.js`, `hub_background.js`, `hub_parser.js`, `pages/landing.js`, `vrp_pages.js`, `popup.html`, `premium.css`, `manifest.json`

## 1.6.65 (zip v103) — Missing "DI Page Composer" template is reported (and a renamed one is accepted)
- The fill picks the page template by name. On a site where "DI Page Composer" is not in the Page Template list, the Page Composer rows never appear and the run stopped after 20 s with a vague message. Now: a template named differently but containing "Composer" is accepted; otherwise the message lists the site's real Page Template options and says the template normally comes from the Core Components plugin (turn it on if it is paused). The same list is in the log.
-> `hub_background.js`, `manifest.json`

## 1.6.64 (zip v102) — Paused-plugin notices are reported
- When the WordPress admin shows notices like "Core Components: The plugin has been paused ... Turn it on", the fill log now says so ("Plugin paused on this site: ... — turn it on: <link>") and, if the page basics cannot be filled, the status message names the paused plugins. Nothing is turned on automatically.
-> `hub_background.js`, `manifest.json`

## 1.6.63 (zip v101) — Internal links: more suggestions
- **Fewer suggestions fixed:** (1) a short fixed word in the text ("service", "parts", "finance") used to hide every longer page of the site that contains that word ("service specials", "schedule service", "parts specials"...). Now the longer page name wins and replaces the shorter word. (2) A page that is listed in the site's sitemap is known to exist, so it is no longer re-checked live (a slow / blocked check made good suggestions vanish); live checks remain only for typed URLs and fixed pages the sitemap does not list.
- Works the same for Landing, Comparison and Blog, with or without Group 1 (the panel does not depend on Group 1; it needs the WordPress Admin URL to read the site's sitemap).
-> `links/il_core.js`, `links/il_popup.js`, `manifest.json`

## 1.6.62 (zip v100) — Internal links: page suggestions while typing the URL
- Typing in a link's URL box now suggests the site's pages from the sitemap (title + URL): "/fin", "apply", "finance apply", "tire"... Matching = the path starts with / contains what was typed, or every typed word is in the page's path or name (a word may be only its beginning). Current-year pages come first. Click a suggestion (or Arrow keys + Enter) to use it: the page is checked and the link is ticked. Esc closes the list; a URL you type yourself is still accepted as before.
-> `links/il_core.js`, `links/il_popup.js`, `links/il_popup.css`, `manifest.json`

## 1.6.61 (zip v99) — Internal links: current-year priority, link follows the text; hub anchor keeps the year
- **2026 first:** when two pages could take a link (/toyota-camry/ and /2026-toyota-camry/, or /new-vehicles/ and /2026/new-vehicles/) the page of the current year wins; a page of an older year is slightly less preferred. Applies to site matches, red text matched to a page, and fixed pages (links/il_config.js: PRIORITY_YEAR, YEAR_BOOST, YEAR_PENALTY).
- **The link follows the link text:** when you extend or cut the link text (click the words), the URL changes to the page that matches the NEW text: "finance" -> /finance/, "apply for finance" -> /finance/apply-for-financing/. A URL you typed yourself is never replaced; double-click goes back to the suggestion and its URL.
- **Hub page Linking Code:** the anchor is EXACTLY the page title — the year is no longer removed (nor "vs" / "comparison" changed).
-> `links/il_config.js`, `links/il_core.js`, `links/il_popup.js`, `hub_link.js`, `manifest.json`

## 1.6.60 (zip v98) — Page title fallbacks (hub anchor), Salesforce website
- **Page title / hub anchor:** a doc whose title is Google Docs' "Title" style (not an H1) had NO title, so the Page Title and the hub anchor stayed empty. The title is now: the H1, else a "Post/Page Title:" line, else the Title-style line, else the first plain line above the "Store: / Meta Title:" lines. The "STOP: PLEASE MAKE SURE YOU ARE IN THE APPROPRIATE TAB..." note is never a title and never content (Landing, Comparison and Blog).
- **Salesforce website:** the Website field is also found where Lightning shows it in the Account's highlights panel (inside header / collapsed after a scroll); the Account page is read from the TOP (it used to be scrolled to the bottom, which collapses that panel); one more fallback reads the page's outside link in a URL field. When nothing is found, the log says what the page had (labels named "Website", outside links, page title).
-> `hub_parser.js`, `blog_parser.js`, `salesforce/sf_page.js`, `manifest.json`

## 1.6.59 (zip v97) — Doc tabs (t.0), no links in button code, hub anchor
- **Google Doc tabs:** a link to the FIRST tab (`?tab=t.0`) used to be exported without the tab parameter, so Google sent EVERY tab and the other tabs' text (and their "Disclaimer:") got mixed in. The tab is now always sent. After the import the status says whether only that tab was read, or warns when Google returned the same text with and without the tab. (Blog import too.)
- **Internal links:** never suggested or added inside a button — neither an actual button link nor button code typed in the doc as text (`<a class="button ..." href="...">`).
- **Hub page Linking Code:** the anchor is ALWAYS the page title (year removed, as before) — it can no longer keep an old or typed value, and every odd space (non-breaking / thin / zero-width) becomes one normal space with the ends trimmed.
-> `hub_background.js`, `blog_background.js`, `hub_popup.js`, `hub_link.js`, `links/il_core.js`, `manifest.json`

## 1.6.58 (zip v96) — Hub link: full final slug
- WordPress shows a long slug SHORTENED with "…" under the title ("2026-toyota-camr…6-toyota-corolla"); the extension used that text, so the hub link got `%E2%80%A6` in the URL. The page link is now read with the WHOLE slug (from the hidden full-slug field / #post_name), and the Hub page Linking Code also repairs a shortened link that was already stored.
-> `hub_background.js`, `hub_link.js`, `manifest.json`

## 1.6.57 (zip v95) — Comparison: Parent Page, image width tick box
- **Parent Page** is now available for Comparison pages (same box as Landing: Auto / No parent / the site's pages via "Load parents from WordPress" / Other). The chosen page is selected in Page Attributes -> Parent and checked at the end.
- **Image row width tick box:** found by its own label ("Max Width Container" / "Full Width ..."), ticked like a person would (box, then its switch/label) and verified. The Comparison image row now ticks it too (as the Landing image row already did). If the box cannot be found the log lists the tick boxes that ARE in the row, instead of staying silent.
-> `popup.html`, `hub_popup.js`, `pages/comparison.js`, `hub_background.js`, `manifest.json`

## 1.6.56 (zip v94) — Comparison contact form, data rows, text size removed
- **Comparison, Group 1 tickets:** the bottom row is the Contact Form (Gravity Form) instead of the Blog Feed. The "Bottom row" box is now shown for Comparison too and Salesforce sets it (Group 1 = contact form, otherwise blog feed).
- **Data rows (comparison table):** all empty Data entries are added first, then filled top-to-bottom with the doc table's rows in order. The table order is right wherever WordPress puts a new entry, and no entry is moved afterwards. (The nested "Add" button selection is back to the one that worked.) The log shows "table row N → Data entry N filled".
- **Removed:** "Text size of all links" and the per-link text size (font size). Choosing how many WORDS are linked (click the words) stays.
-> `pages/comparison.js`, `popup.html`, `salesforce/sf_popup.js`, `hub_background.js`, `links/il_core.js`, `links/il_popup.js`, `links/il_popup.css`, `links/il_config.js`, `manifest.json`

## 1.6.55 (zip v93) — Internal links: choose how many words are linked
- The words around each suggestion are clickable. Click a word before/after the highlighted link text to EXTEND the link up to it ("finance" -> "finance team", "apply for finance"); click the first/last highlighted word to drop it, or a word inside to cut back to it; double-click resets to the suggestion.
- The new text is checked first: it must be ONE piece of paragraph/list text (not split by bold, a line break or another link); otherwise a short note says why it was not changed.
- Works for red text from the doc, fixed pages and site matches; the font-size option stays as an extra.
-> `links/il_core.js`, `links/il_popup.js`, `links/il_popup.css`, `manifest.json`

## 1.6.54 (zip v92) — Hub button code, comparison table order, link text size
- **Hub page Linking Code** now gives the button markup: `<a class="button primary-button" href="/final/url/">Title</a>`. Only the URL (the page's final WordPress link) and the anchor text change. The classes are in a "Button classes" box (remembered; empty = plain link).
- **Comparison table order:** the Data entries were added with the "+" icon of the first existing entry, which inserts BEFORE it, so the table came out reversed. The repeater's own bottom "Add" button is used now, and the entries are checked/re-ordered at the end to match the doc's table (first row first).
- **Internal links — text size:** "Text size of all links" + a size on each link (normal, 115%, 130%, 150%, 200% or custom like 18px / 1.4em). Written as `style="font-size:..."` on the link.
-> `hub_link.js`, `popup.html`, `hub_background.js`, `links/il_core.js`, `links/il_popup.js`, `links/il_popup.css`, `links/il_config.js`, `manifest.json`

## 1.6.53 (zip v91) — Internal links: fixed page groups, fuzzy red text, Load sitemap
- **Red text matched by meaning of words:** "applying for financing" now finds the page "Apply for Financing" (endings and filler words ignored). Exact words = verified, close = "check".
- **Fixed pages with synonyms** (links/il_config.js, FIXED_PAGES): contact us / reach out to / get in touch; value your trade; apply for financing; finance / financing / finance center; service / service center / service department; schedule service; service specials; parts / parts center / parts department; parts specials; new vehicle specials; team / staff; new / pre-owned / certified pre-owned. If the site's sitemap has a page with that name, its REAL URL is used (e.g. /national-offers/); a page that does not exist is not offered.
- Phrases are matched ignoring endings (finance = financing, part = parts). Longer phrases are linked first, and two phrases never overlap.
- **Load sitemap:** a box for a sitemap address (XML or HTML, optional) + "Load sitemap" button, and a filterable list of every page that was read.
-> `links/il_core.js`, `links/il_popup.js`, `links/il_popup.css`, `links/il_config.js`, `manifest.json`

## 1.6.52 (zip v90) — Internal links: Show more + sitemap fetch fixes
- **Show more:** the best 7 suggestions come first; a "Show N more suggestions" button checks and adds the next 7 (up to 40 in the pool).
- **Sitemap not read:** (1) an empty sitemap result is no longer cached, "Re-check links" starts clean; (2) an Admin URL without https:// (www.site.com) now works; (3) when the Admin URL is filled AFTER the import (ticket flow, or set by a script) the panel scans again by itself instead of staying on "not checked yet"; (4) failures say what was tried.
- Short model names written in capitals (GLC, GLE, CLA) can be suggested when the sitemap names a page that way.
-> `links/il_core.js`, `links/il_popup.js`, `links/il_popup.css`, `popup.html`, `manifest.json`

## 1.6.51 (zip v89) — Internal links: HTML sitemap + page names
- Reads the site's HTML sitemap page (/sitemap/, /sitemap, /site-map/) in addition to the XML sitemap, and its sub-sitemaps (blog-posts-sitemap, models-sitemap...). Both are merged by page.
- Uses each page's real NAME (the link text, e.g. "Collision Center", "Tire Center") to find opportunities, not only the URL. Red anchors that equal a page name are matched to that page directly.
- www / non-www and redirects are treated as the same site (a mismatch used to throw every page away).
- The panel now says what it read ("Read 120 pages: XML 80, HTML 40") or what it tried when nothing could be read, and says so when no opportunity is found.
- A leading year in a slug (2026-tire-rotation-guide) is ignored when matching; guessed fixed phrases removed (only new/used vehicles stay; the rest is found from each site's own pages).
-> `links/il_core.js`, `links/il_popup.js`, `links/il_config.js`, `manifest.json`

## 1.6.50 (zip v88) — Internal links: up to 7 smart suggestions
- New: the extension now reads the site's sitemap and looks for each page's name (e.g. /hybrid-vehicles/ -> "hybrid vehicles") inside the body. Matches in paragraphs / lists (never headings or existing links) become suggestions.
- Ranking: red text from the doc first, then your fixed phrases, then site matches by score (more specific phrase + shorter URL = higher). At most 7 shown, one phrase per page, no overlapping phrases, spread over different paragraphs first. Generic pages (privacy, contact, blog...), vehicle/VIN pages and pages that do not exist are never suggested.
- Each row says why it was suggested ("red in your doc" / "from your fixed list" / "matches your page /x/").
-> `links/il_core.js`, `links/il_popup.js`, `links/il_config.js` (MAX_SUGGESTIONS, GENERIC_SLUGS), `popup.html`, `manifest.json`

## 1.6.49 (zip v87) — Internal links panel layout fixed
- The popup's global input/button styles made each tick box full-width and squeezed the phrase, context and badge into a thin strip. The panel now has its own layout (tick box + content in two columns, readable badges, compact button).
- The panel is no longer shown empty: it appears only when there are links to review (it was being force-shown by the Publishing-type visibility rule).
-> `links/il_popup.css`, `popup.html`, `manifest.json`

## 1.6.48 (zip v86) — Internal links: context + manual approval
- Each link row shows ~3 words before and after the phrase (the exact place that would be linked), the phrase highlighted.
- Nothing is pre-ticked any more: only links you tick are added; the rest stay plain text.
-> `links/il_core.js`, `links/il_popup.js`, `links/il_popup.css`, `popup.html`, `manifest.json`

## 1.6.47 (zip v85) — Internal linking
- New **Internal links** panel (Landing/Comparison and Blog). Fixed phrases found in the body (e.g. "new vehicles") are checked on the live site; if the page exists, the first occurrence becomes a relative link (`/new-vehicles/`). Red text in the doc is matched to a page by its slug through the sitemap.
- Badges: verified (ticked for you) / check / not found (never linked). Untick a link or type your own URL.
- Edit the list of fixed pages in `links/il_config.js`.
-> `links/il_popup.js` (+ `il_popup.css`, `il_config.js`), `popup.html`, `hub_popup.js`, `blog_popup.js`, `manifest.json`

## 1.6.46 (zip v84) — Disclaimer kept with its label; Google Doc TABS
- **Disclaimer:** `Disclaimer: Driver-assistance features...` is kept exactly as written (label + text). Only a blank `Disclaimer:` (nothing after it, or N/A / None) is removed.
- **Tabs:** Salesforce lookup no longer collapses several links of the same Google Doc into one: each tab link (`?tab=t.xxx`) is its own choice, shown as `[tab t.xxx]` in the list, and the one picked/pasted is the one imported. The Blog import now also exports only the linked tab (Landing/Comparison already did).
-> `hub_parser.js`, `blog_parser.js`, `salesforce/sf_page.js`, `salesforce/sf_cdp.js`, `salesforce/sf_popup.js`, `blog_background.js`, `manifest.json`

## 1.6.45 (zip v83) — Salesforce subject/website, H1 title, disclaimer, row order
- **Subject:** read from the visible Subject field of the ticket only (ignores hidden tabs, related lists, table headers and the "Edit Subject" button text).
- **Website:** the Account hover card (Website row) is tried again, and the Account-page fallback now also understands the hover-card/Aura layout.
- **H1 = page title** (Comparison, Landing, Blog). Only the first H1 is the title; other H1s stay in the content.
- **Disclaimer:** real disclaimer text is now kept (added at the end); only a blank "Disclaimer:" (or N/A / None) is dropped.
- **Row order:** after the rows are built the page is checked and rows are put back in order (Page Title first ... Contact Form / Blog Feed last).
-> `salesforce/sf_page.js`, `salesforce/sf_config.js`, `hub_parser.js`, `blog_parser.js`, `hub_background.js`, `manifest.json`

## 1.6.44 (zip v82) — Blogs: category from WordPress + the same speed-ups as the landing page
- **Category:** the blog's category is now set (before, it was only shown). The site's real category list is read from WordPress (a "Category" box in the Blog panel with **Load categories from WordPress**, like the parent pages). A **features blog** (the Category in the Google Doc, the title or the keyword says "features") gets ONE category only: the make's own ("BMW Features", "Chevy Features" ...) when the blog is about that make, otherwise "Model Features", then "Car / Vehicle Features", then any "... Features". Other blogs get the category named like the Category in the Google Doc. You can pick another category or "Don't set a category" in the box; Auto is the default for every new import. If the popup could not read the list, the fill reads it from the WordPress editor itself.
- **Faster:** auto-run opens WordPress for a blog right after the import (it no longer waits for the image). If the image is still being searched / chosen, the post is filled without it and the image is uploaded (alt text, featured image, at the top of the post) by itself the moment it is downloaded; with auto-save on, the draft is saved again.
- The WordPress tab is brought to the front and the green progress box shows on the blog page too.
-> `blog_category.js` (new), `blog_category_popup.js` (new), `blog_background.js`, `autorun_popup.js`, `popup.html`, `manifest.json`

## 1.6.43 (zip v81) — you can see where the fill is on the WordPress page
- A small green box (bottom right of the WordPress page) shows what the extension is doing — the same text as the popup status ("row 3 of 9: …"); it is red if something failed and disappears 40 seconds after the last update. It ignores clicks, so it never gets in the way.
- The WordPress tab is made the visible tab of its window on every step, and its window is brought to the front once at the start (not while you are choosing the image in the library).
-> `hub_background.js`, `manifest.json`

## 1.6.42 (zip v80) — any 1400-wide image size is accepted; the fill shows which row it is on
- **Image Library:** an image whose 1400-wide size is labelled "large" / "original" (no size called "landing" or "banner") is now used. Sizes labelled landing / banner are still preferred; among the others the height closest to 500 wins. The finished file must be 1400 wide and at least 200 high (blog images stay exactly 1000x400).
- **Progress:** while WordPress is being filled the status line says which row it is on ("row 3 of 9: Hero banner"), then "All rows built — filling the meta title / description and checking the page…".
-> `images/img_background.js`, `hub_background.js`, `manifest.json`

## 1.6.41 (zip v79) — parent page picked on any dealer site; Linking Code with Draft + Publish; WordPress tab can't be closed by a helper window
- **Parent page:** the popup's "Auto" parent is a generic name (e.g. Manufacturer Information) that does not exist on every dealer site, so nothing was picked. When the exact name is not in WordPress's Page Attributes list, the extension now chooses from that real list (make + research/information, then Manufacturer Information, Research Hub …; Model Comparisons for "X vs Y" pages). The Page check compares against what was really picked.
- **Hub page Linking Code:** the separate Page link box is gone. The Linking Code has two buttons: **Draft** (the page's draft/preview link from WordPress) and **Publish** (its real link with the parent folder, e.g. `/cadillac-research/page-slug/`, updated after Save Draft / Publish). Each button copies the `<a href>` code.
- **"Leave site? Changes may not be saved":** the WordPress tab could be opened inside the Image Library window (it was the focused window while you were choosing the image); when that window closed after you picked, it took the WordPress tab with it. WordPress tabs now always open in your normal browser window, and a helper window is closed only if nothing else is in it (otherwise only its own tab is closed).
-> `hub_background.js`, `hub_link.js`, `popup.html`, `premium.css`, `win_util.js` (new), `blog_background.js`, `images/img_background.js`, `salesforce/sf_background.js`, `clear_all.js`, `manifest.json`

## 1.6.40 (zip v78) — external links: nofollow + new tab; Google's wrapped links fixed
- Links copied from a Google Doc come as `https://www.google.com/url?q=REAL&sa=D&…`; the real address (`REAL`) is now used, for the Blog, Landing and Comparison imports.
- Every **external** link (another website than the dealer's) gets `target="_blank"` and `rel="nofollow noopener"`. Links to the dealer's own site, relative links (`/page/`), `#anchors`, `mailto:` and `tel:` are left alone. For landing / comparison pages this is applied again when the preview is made (the dealer's site is known by then, so its own absolute links are not marked); for blogs the dealer's site is known at import.
-> `link_rules.js` (new), `hub_parser.js`, `blog_parser.js`, `blog_background.js`, `hub_popup.js`, `parser.html`, `popup.html`, `hub_popup.html`, `manifest.json`

## 1.6.39 (zip v77) — image added later by itself + Page link box
- **Image downloaded after the fill is added by itself.** If the page is filled while no image is ready (not picked yet, still being chosen, or not ready within 2.5 minutes), the image row is left blank and the extension waits. As soon as an image is downloaded for this task it brings the WordPress tab to the front, uploads it through Add Media (alt text, size, Insert) into that row and updates the Page check. Cleared by a new run / Clear all.
- (the separate "Page link" box that was added here was removed again in 1.6.41 — its data now feeds the Hub page Linking Code.)
-> `hub_background.js`, `manifest.json`

## 1.6.38 (zip v76) — Auto-run: image of the previous task is cleared; version shown in the auto-run box
- Pressing Find now clears the previous task's image (and any open picker window), so an old image can never look like it was picked automatically. The image search then runs in choose mode, so the options appear for you to click.
- The auto-run box ends with `(extension vX)` so you can see which build is loaded. -> `autorun_popup.js`, `manifest.json`

## 1.6.37 (zip v75) — side panel, 3 fields removed, meta filled early
- **Side panel instead of the toolbar popup:** the toolbar popup closes whenever another window or tab takes focus (WordPress, Image Library, Salesforce helper), which looked like "Apply to form did nothing, click again". The tool now opens in Chrome's side panel when you click the extension icon; it stays open. It is not a tab or a window. (To go back to the old popup: remove `side_panel` from `manifest.json`, put `"default_popup": "popup.html"` back under `action`.)
- **Removed** from the form: Learn More URL, Vehicle Inventory URL, Vehicle Name (the page uses the same defaults as when they were empty).
- **Meta title + description are filled right after title/template/parent/slug**, not at the very end (the final pass still runs as a safety net).
-> `manifest.json`, `background.js`, `popup.html`, `hub_popup.html`, `hub_popup.js`, `hub_background.js`

## 1.6.36 (zip v74) — Auto-run: the image picker is brought into view
- While the page waits for you to choose the image, the popup switches to the tab that holds the image options and scrolls to them (same options as the manual way). Click the image you want; it downloads and the run carries on. -> `autorun_popup.js`, `manifest.json`

## 1.6.35 (zip v73) — same changes as v72, version number raised so you can see the new build is loaded (chrome://extensions)

## 1.6.34 (zip v72) — Auto-run: no extra window + image insert fix
- Removed the step that re-opened the popup as its own window (`popup.html?win=1`) when a run started. Nothing else changed; if the toolbar popup closes, click the icon again and the run carries on (progress is kept).
-> `autorun_popup.js`, `CHANGELOG.md`
- **Image insert fix:** before "Insert into page" the image row's own editor is made the active editor (that row is filled last, so WordPress could send the image to another row), and the check afterwards looks in both the Visual editor and the Text box and waits up to 5s for the image to show. Auto-run now always lets you choose the image (the "Let me choose" tick is switched on when it starts the search); after you click an image it downloads and the run carries on by itself.
-> `hub_background.js`, `autorun_popup.js`

## 1.6.34 (zip v71) — Auto-run: one click on Find, the rest follows (steps run in parallel)
**Why:** the work itself was ~40s but a task took 3-4 minutes, because every step waited for the previous one and for a click.
- **Run everything automatically** (new tick box under Find, on by default; untick for the old manual way). After **Find**: ticket read -> the Google Doc is imported as soon as the ticket shows it (**without waiting for the website**) -> the **image search starts as soon as the title is in** (runs while Salesforce is still finding the website) -> Salesforce finishes -> Preview -> WordPress opens -> page filled + Page check. A progress line (✓ / … / ○) shows where it is; **Stop** hands control back.
- It only clicks the same buttons / fills the same fields as by hand. If a step fails (no doc, import error, preview error, no website) it stops with the reason and you carry on by hand. Landing / Comparison open WordPress without waiting for the image; the **Blog** waits for its image first.
- The toolbar popup closes whenever another window takes focus, so a run re-opens the popup as a small window (`popup.html?win=1`) that stays open. WordPress still opens in your normal browser window.
- **Image added last:** if the Image Library is still busy when WordPress is being built, the image row is built blank and the image (name check, save, Add Media) is added after all rows are done (waits up to 2.5 minutes, also while you are choosing the image). If it was ready already, nothing changes.
- **Website saved per dealer:** the Account website is remembered for 60 days (by Account name), so the Account page is skipped next time (about 7s). Correct the website in the SF card if a dealer moved. (Stored as `sfWebsiteCache`.)
- Salesforce now publishes the Google Doc, subject, Group 1 and task type as soon as it has read them (`early` in `sfLookupState`).
- **Time log:** new top entry "Whole task" (seconds from one step to the next, from the first click to the filled page), the WordPress page-load time is included in the WordPress fill, and the Image Library shows its **search** and **download** separately in Choose mode.
-> `autorun_popup.js` (new), `salesforce/sf_background.js`, `salesforce/sf_popup.js`, `hub_background.js`, `images/img_background.js`, `timelog_popup.js`, `popup.html`, `premium.css`, `manifest.json`
- Not included on purpose: uploading the image through WordPress's REST API (needs live WordPress testing).

## 1.6.33 (zip v70) — Automatic Page check (no more checking the page by hand)
**Why:** the run itself is ~40s, but every page then had to be checked manually.
- Right after the WordPress fill, the extension reads the page (**read-only — it changes nothing**) and compares it with what the doc / popup asked for. The result appears in a **Page check** box in the popup: problems first (red, box opens by itself), then the OK ones with the value found.
- Checks: page title, slug, template, parent page, Yoast meta title + description (with character counts), number of rows on the page, the text of every content row, comparison data rows filled, banner image uploaded + inserted (alt text) and the image file saved on the computer.
- The WordPress status line also starts with `PAGE CHECK: all N OK` or `PAGE CHECK: n need attention (names)`. A new run clears the old check; Clear all clears it too.
- Landing / Comparison / Hub only for now (Blog uses a different editor).
-> `hub_background.js` (`verifyPage` + `addCheck`), `pagecheck_popup.js` (new), `popup.html`, `premium.css`, `manifest.json`

## 1.6.32 (zip v69) — Time log is back, shown right in the popup (all stages)
- **Time log** box at the bottom of the popup (click to open): seconds for every step of the latest run, slowest steps highlighted, a bar per step, and a **Copy time log** button. Updates live while a run is going.
- Covers **Salesforce lookup** (helper window, Lightning ready check, search, ticket read, Account -> website), **Google Doc import** (download, parse), **Image Library** (find + download) and the **WordPress fill** (every row, image upload, CSS/Yoast) / Blog fill. Header line shows the sum of the latest run of each stage.
- Nothing else changed; it never throws, so it cannot break a run. **Clear all** also clears it.
-> `timelog.js` (new), `timelog_popup.js` (new), `salesforce/sf_background.js`, `hub_background.js`, `blog_background.js`, `popup.html`, `premium.css`, `manifest.json`, `CHANGELOG.md`

## 1.6.31 (zip v68) — Clear all fixed + premium look
- **Bug:** the global `button { width:100% }` rule stretched the Clear all button over the whole header, which squeezed the title and the whole popup. Clear all is now a small pill (`width:auto`), inside a dark header.
- **Premium skin** (`premium.css`, loaded last, visual only): dark teal hero header with gold hairline, layered card shadows, rounded inputs with focus ring, gradient primary buttons, soft secondary buttons, gold-topped Salesforce card, section titles with divider, signature "crafted by Akshay". Remove the `<link href="premium.css">` line in `popup.html` to get the old look back.
-> `premium.css` (new), `popup.html`, `manifest.json`, `README.md`

## 1.6.30 (zip v67) — Cars.com branding, Clear all no longer cut off, Time log removed
- Title is now **All in 1 Publishing Automation Tool** (popup, window title, extension name); small label above it says CARS.COM; "by Akshay" added at the bottom-right of the popup.
- **Clear all** button moved into the header row (it was positioned absolutely and got cut off at the top).
- **Time log** box removed from the popup (and its code). Timings are still measured in the background but nothing is shown.
→ `popup.html`, `hub_popup.html`, `hub_popup.js`, `manifest.json`, `README.md`

## 1.6.29 (zip v66) — Salesforce: search no longer clicks too early, suggestion is hovered + clicked reliably
**Problem:** the search started before Salesforce had finished loading, and the suggestion row ("ST-… Service Task") was not getting clicked (my v65 speed cuts made the early start worse).
- **Ready check instead of a blind wait:** waits for page loaded + no spinner + header search button standing still (usually 2-3s, max 15s) — new `pageReady` in `sf_page.js`.
- Search box not opening -> clicks the header button again (3 tries).
- Helper window is focused/visible before searching (Lightning does not build hover rows otherwise).
- Suggestion: waits until the row stops moving (the list refreshes while typing), moves the mouse onto it (hover), pauses, then presses/releases; checks that the ticket really opened; retries 3 times; only then falls back to Enter.
- Typing delay 35ms (12ms was too fast), small pauses restored where Lightning needs them.
-> `salesforce/sf_search.js`, `sf_page.js`, `sf_background.js`, `sf_config.js`

## 1.6.28 (zip v65) — Image always saved to Downloads, faster Salesforce, Clear all button
- **Image not saved after selection:** the file was saved from a very large `data:` URL, which Chrome can silently refuse, and auto mode never saved at all. Now the real https link is downloaded first (data URL only as backup), Chrome's "complete" is awaited, and the popup says "Saved in Downloads as <name>" or shows the exact error. Auto mode (no manual pick) also saves now.
- **Salesforce:** removed the fixed 5s wait before the search (now ~0.4s, the search button is polled), typing delay 60ms -> 12ms, redirect/settle/page waits cut 3-4x.
- **Clear all** button (top-right): clears every stored value (local + session), closes the helper image window and reloads the popup blank.
→ `images/img_background.js`, `images/img_popup.js`, `salesforce/*`, `clear_all.js` (new), `popup.html`, `manifest.json`, `README.md`

## 1.6.27 (zip v64) — Domain suffix uses the dealer's site (not "-google") + much faster run
**Problem 1:** image saved to Downloads as `<slug>-google.jpg`. The domain was read from the *active browser tab* (the Google Doc) instead of the dealer's website.
- The domain now comes from the **WordPress Admin URL** in the popup. `siteSlug()` also refuses google / salesforce hosts, so "-google" can never appear again.
- Rule unchanged: the plain slug is used; the domain is added only when a file with that name already exists (Downloads / the site's media library).
**Problem 2:** a run took 3-4 minutes. Cuts (fixed waits only, no logic removed):
- Image Library: scrolls the result list at most 4 times (was up to 15 x 1.2s), checks the best 8 images (was 14), in auto mode stops after 3 good matches; faster polling; library window wait 0.3s instead of 1.5s.
- WordPress fill: Add Row / popup / new-row / editor / Add Media / upload / Yoast polling and fixed pauses cut by 2-4x.
→ `images/img_name.js`, `images/img_popup.js`, `images/img_background.js`, `hub_background.js`, `manifest.json`, `README.md`

## 1.6.26 (zip v63) — Time log you can actually see
**Problem:** the timing numbers were only at the very end of one long status sentence, and the popup closes when WordPress opens, so they were never seen.
- New **Time log** box at the bottom of the popup (click to open): every step of the last run with its seconds, slowest first, plus total; **Copy time log** button. Saved in `chrome.storage.local`, so it is still there after the popup was closed.
- Landing/Comparison: title/template/parent wait, debugger attach, image name check, image save-as-file, every row, CSS+Yoast. Blog: image upload, fill. Image Library: seconds for find + download.
- Use it to see what is slow before cutting anything.
→ `hub_background.js`, `blog_background.js`, `images/img_background.js`, `hub_popup.js`, `popup.html`

## 1.6.25 (zip v62) — no silent loss of body copy + this README/CHANGELOG
**Problem:** the first paragraph of the doc could be missing from the page.
**Causes found in the parsers, and fixes:**
- A paragraph was dropped whenever its text was *equal* to a field value anywhere in the doc (e.g. an intro paragraph identical to the Meta Description). Now only the real **label → value pair** is treated as front-matter (`fieldPairs()`), the same way `fieldValue()` reads it.
- After a bare `Buttons:` / `Image Code:` label the NEXT line was always swallowed, even if it was real copy. Now only a code-looking line (`<…`, `[…`, `href=`/`class=`) is skipped.
- New **skipped-content report**: lines that look like copy but were left out (`Note:` lines, link-only lines) are listed in the popup status after import ("⚠ NOT copied into the body …").
**Not confirmed:** the exact doc that lost its first paragraph was not available — send the doc link/export to confirm the cause.
→ `hub_parser.js`, `blog_parser.js`, `hub_popup.js`, `blog_popup.js`, `README.md`, `CHANGELOG.md`

## 1.6.24 (zip v61) — Landing: Page type → suggested Parent page
- Page type dropdown (15 types) + "Load parents from WordPress" (public REST `/wp-json/wp/v2/pages`).
- Best parent pre-selected by ordered rules; the make in the title picks `<make>-research` style parents; other makes' parents are not suggested.
- Guard: a blank parent dropdown after the popup restores old values falls back to Auto.
→ `hub_parent.js` (new), `popup.html`

## 1.6.23 (zip v60) — Linking code: only url + anchor text
→ `hub_link.js`, `popup.html`

## 1.6.22 (zip v59) — Linking code: no `title=""` by default
## 1.6.21 (zip v58) — Linking code: anchor text without the year, plain "vs"
## 1.6.19 / 1.6.18 (zip v56 / v55) — Linking code: box renamed "Hub page Linking Code", title attribute made optional
## 1.6.17 (zip v54) — Hub page link box added (Landing + Comparison)
*(these five steps led to the final format in 1.6.23: `<a href="/slug/">Anchor text</a>`)*

## 1.6.20 (zip v57) — Comparison pages use the same image feature as landing
- Banner image box (1400×500) now also for Comparison; image uploaded with alt text and inserted into the Comparison Imagery Row.
- Comparison titles "A vs B" get one search chip per vehicle.
→ `pages/comparison.js`, `hub_popup.js`, `hub_background.js`, `images/img_popup.js`, `popup.html`

## 1.6.16 (zip v53) — Blog: Featured image
- Same uploaded image is set as the post's Featured image (Classic: `wp.media.featuredImage.set`, fallback hidden `_thumbnail_id`; Gutenberg: `featured_media`).
→ `blog_background.js`

## 1.6.15 (zip v52) — Blog image box always visible
- Blog image box moved out of the draft section to its own card under the Google Doc import (also in the standalone blog window).
→ `popup.html`, `blog_popup.html`

## 1.6.14 (zip v51) — Blog image 1000×400 + upload at the start of the post
- Image Library picker made reusable (landing 1400×500, blog 1000×400, separate storage).
- Blog: image uploaded to the media library with alt text and placed at the very start of the content. Alt order: popup box → Doc "Alt Text" → search text → post title. Stored blog image cleared after use / on clear / on new import.
→ `images/img_popup.js`, `images/img_background.js`, `blog_background.js`, `popup.html`

## 1.6.13 (zip v50) — Disclaimer switch + popup message
- `BLOG_APPEND_DISCLAIMER` / `HUB_APPEND_DISCLAIMER` = `false`: disclaimer is cut out of the article but not added; popup says "found in the doc but NOT added — add it by hand".
→ `blog_parser.js`, `hub_parser.js`, `hub_popup.js`
