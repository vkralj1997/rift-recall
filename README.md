# Rift Recall V4
GitHub Pages-ready LoL guessing arcade.

## New in V4
- Champion Classic includes Region and Most Played Lane; no Difficulty.
- Classic has standard 10-guess and endless modes.
- Ability Guess has single and endless modes, random ±90°/180° rotation, optional mirror, grayscale reveal sequence, and optional spell bonus.
- Skin Reveal awards optional exact-skin bonus after champion identification.
- Points remain in the side score panel instead of repeated popup windows.
- Local username/profile without email, plus browser-local stats.
- Rift Shop with permanent themes and stored helper tokens.
- Existing Higher/Lower and Endless Quiz included.

Most-played lane is loaded from CommunityDragon champion position play-rate data. If unavailable, the game displays Unknown instead of guessing. Region is derived from available champion biography metadata and may show Runeterra when no specific region is found.

Upload all files to the GitHub repository root. GitHub Pages should deploy from `main` and `/(root)`.

## V4.3 bundled region/lane data
- Champion Classic now uses bundled `champion-extra.json`; it no longer depends on the broken runtime lane-data scrape.
- Ashe is Freljord / Bottom.
- Curated region and primary-lane mappings are included, with deterministic role fallback for future champions so `Unknown` is not shown.
- Includes all V4.2 features: 2 tokens per correct main guess, +1 optional bonus token, 25-token hints, designs for 500/3,000/10,000 tokens, local profile/shop, endless modes, and floating status panel.

## V5
- Added Short Lore Guess in Single and Endless modes.
- Higher or Lower and the old Endless Quiz are visibly marked Coming Soon and cannot start.
- Added XP and profile levels. Correct main answers give 10 XP; optional bonuses and first-try lore bonuses give 5 XP.
- XP needed per level starts at 100 and increases by 25 each level.
- Every level-up awards one hint plus an increasing token reward: `5 + (new level × 2)` tokens.
- Added a daily chest, five achievements with token rewards, and progression details in the floating status panel/profile.
- Fixed live hint quantity refresh after buying a hint. A zero-count hint button is disabled and cannot activate.
- Preserves V4.3 region/lane data and V4.2 economy/shop/themes.

## V5.2
- Improved base readability and increased text/control sizing.
- Added responsive layouts for 720 px and 380 px screens, touch-friendly controls, mobile navigation, compact floating status, and scrollable comparison rows.
- Champion autocomplete now only shows names beginning with the typed text, limited to 12 results.
- Added Rift Shop coupon redemption. `Void2027` awards 20,000 shop tokens once per local browser profile. Coupon matching is case-insensitive.

## V5.3 local profile backup
- Profile window now includes Export Profile and Import Profile.
- Export downloads a `.rrprofile` file containing the complete local profile.
- Backup content is protected with an HMAC-SHA-256 integrity signature through the browser Web Crypto API.
- Imports reject edited files, malformed values, impossible statistics, unsupported formats, and duplicate/invalid structures.
- Import previews current versus imported level, tokens, and hints before replacement.
- The current local profile is automatically saved in `rrV4-before-import` before replacement.

### Security limitation
Because GitHub Pages is a public static site, the signing secret is present in client JavaScript. This reliably detects casual file editing but cannot stop a technically skilled user who reverse-engineers the application. Fully cheat-resistant profiles require server-side storage/signing such as Supabase Edge Functions, Cloudflare Workers, or another backend.

## V5.4 atmosphere and accessibility
- Added an original 64-second ambient background loop, default volume 8%, with Music On/Off and volume control.
- Added lightweight synthesized sound effects for correct, wrong, and level-up events with separate volume controls.
- Added original Modern crystal and Legacy gauntlet cursor choices, plus System cursor. Custom cursors disable on touch devices.
- Added Reduce Motion and Focus Mode.
- Settings persist in the existing local profile and are included in profile exports.
- Music automatically ducks to 25% of its selected volume when the tab is hidden.

No setup, API key, external audio hosting, or server is required. Audio and cursor assets are bundled in `assets/`.

## V5.5 achievements and autocomplete fix
- Added 24 one-time achievements covering total correct answers, first attempts, answers under 10/5/3 seconds, streaks, Classic, Skin Reveal, Ability Guess, Lore Guess, and levels.
- Achievement unlocks show a small bottom-right notification for about five seconds with the token reward.
- Maximum three notifications are visible at once; notifications are mobile responsive and honor Reduce Motion.
- Achievement state, unlock time, and claimed reward are stored in the local profile and included in backup exports.
- Fixed champion autocomplete remaining open after selection. It now closes on mouse/touch selection, keyboard selection, form submit, input blur, Escape, and clicks outside the answer area.

### V6
Lore Guess is now the main mode with Easy, Medium and Hard endless runs. Endless Quiz is playable with three lives and mixed question types. Random Data Dragon splash art animates in the background, and each solved champion receives a random skin reveal card.
