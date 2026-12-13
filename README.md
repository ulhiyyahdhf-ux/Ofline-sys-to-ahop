# Bake Boss (Private)

Single-user, offline, PIN-encrypted accounts app. No server, no sign-up.
Data is encrypted on the device (AES-256-GCM, key derived from your PIN with PBKDF2, 310,000 rounds). Forgotten PIN = data cannot be recovered; use Settings > Encrypted backup regularly.

## Install via GitHub Pages / GitHub Pages மூலம் இன்ஸ்டால் செய்ய
1. github.com > New repository > name: `bake-boss` (Public) > Create.
2. "uploading an existing file" > upload ALL files from this folder (index.html, sw.js, manifest.webmanifest, icons, .nojekyll) > Commit.
3. Settings > Pages > Source: "Deploy from a branch" > Branch: `main` / `(root)` > Save.
4. After ~1 minute open `https://<your-username>.github.io/bake-boss/` on your phone in Chrome.
5. Chrome menu (3 dots) > Add to Home screen / Install app.

Tip: the repository is public but contains only the app, never your data. Your data stays in your phone's browser, encrypted.
(.nojekyll கோப்பு மறைந்திருந்தால் பிரச்சனை இல்லை; பதிவேற்றம் செய்யப்படாவிட்டாலும் வேலை செய்யும்.)

## New in this version / இந்தப் பதிப்பில் புதியவை
- Dashboard: expected monthly sale (average per day × days in month), leave days list, expenses grouped by Main category → Subcategories, and **Export Dashboard (PDF)** at the end of the page.
- Notes: optional reminder date and time (✏ to edit). Notifications need permission; they fire while the app is open/in background, and on browsers that support scheduled notifications even when closed. For a guaranteed alert use "📅 Add to phone calendar" in the note's edit window.
- Accounts: tap any ledger entry to edit or delete it; ✏ next to 🗑 renames the account.
- Categories: Settings > Manage categories now has Main category and Subcategory. Entries pick a subcategory. Existing categories were moved under a main category called "General" - re-add them under new mains to regroup (past entries regroup automatically).
- Updating an installed app: re-upload all files to GitHub, then close and reopen the app (sw.js changed).

## Update 2
- Entry form: choose Main category first, then its Subcategory.
- Settings > Share my data (export) creates an encrypted .bbs file (own share password); Settings > Import shared data adds that person's accounts, entries, notes, recipes, costs and categories to yours without deleting anything.

## Update 3
- Share my data: choose sections (Accounts / Recipes / Other) before creating the .bbs file.
- Import shared data: choose the file + password, tick the sections to import. Everything is added as NEW entries in the same section; existing data is never changed.

## Update 4
- Cost Calculation: shared **Ingredients & prices** list. Pick an ingredient in a cost row; its price is used in every cost sheet. Change a price (in the list or in any row) and all sheets update. Add/remove ingredients any time (removing keeps the old price inside existing rows).
- Recipes and cost sheets can be renamed (✏) or deleted (🗑) from the list or inside.
- Settings > Theme: Bakery Gold, Rose Berry, Forest Green, Ocean Blue, Night (dark).

## Update 5
- Cost Calculation > Ingredient list & prices is now a full page (table: item name, price, edit/delete). Tap a price to change it.
- Cost sheet starts with an ingredient checklist: tick an item, type weight/quantity, price is automatic. Custom items still possible with +.
- Recipe ingredients are chosen from a dropdown of the same ingredient list (or Custom item).
- Cost result shows cost per unit, profit per unit, profit % (of cost), margin % (of selling price) and total profit; also in the PDF.
- Settings > Theme & colors: 5 themes + any color you pick.
