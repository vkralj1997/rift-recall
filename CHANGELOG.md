# Rift Recall Changelog

## V5.5 - Achievements and autocomplete fix
- Added 24 one-time achievements for total correct answers, instant guesses, answers under 10/5/3 seconds, streaks, Champion Classic, Skin Reveal, Ability Guess, Lore Guess, and profile levels.
- Added small bottom-right achievement notifications with descriptions and token rewards.
- Notifications disappear automatically, show up to three at once, work on mobile, and respect Reduce Motion.
- Achievement unlock state, timestamp, and claimed reward are retained in the local profile and included in profile backups.
- Fixed champion autocomplete staying open after selection. It now closes after mouse/touch selection, keyboard selection, form submit, input blur, Escape, and clicks outside the answer area.

## V5.4 - Atmosphere, cursors, and accessibility
- Added an original low-volume fantasy ambient loop with Music On/Off.
- Added music volume control with an 8% default.
- Added synthesized sound effects for correct answers, wrong answers, and level-up events.
- Added separate Effects On/Off and volume control with a 25% default.
- Added original Modern Crystal, Legacy Gauntlet, and System cursor choices.
- Custom cursors disable automatically on touch devices.
- Added Reduce Motion and Focus Mode.
- Music volume automatically lowers while the browser tab is hidden.
- Audio and cursor preferences are stored in the local profile and transferred with profile export/import.

## V5.3 - Local profile backup
- Added Export Profile and Import Profile to the Profile window.
- Export creates a `.rrprofile` file containing profile name, level, XP, tokens, hints, statistics, achievements, designs, redeemed coupons, Daily Chest state, and settings.
- Added HMAC-SHA-256 integrity verification using the browser Web Crypto API.
- Added import validation for malformed files, impossible levels/XP, negative values, wins greater than games, and correct answers greater than total answers.
- Import shows a comparison before replacing the current profile.
- The current profile is automatically retained in `rrV4-before-import` before replacement.
- This protects against casual editing. Fully cheat-resistant profiles still require a backend such as Supabase Edge Functions or Cloudflare Workers.

## V5.2 - Mobile UI, autocomplete, and coupons
- Increased base font size and improved line spacing, input sizing, button sizing, and modal readability.
- Added responsive layouts for 720 px and 380 px screens.
- Improved mobile navigation, game cards, shop, statistics, skin reveal, floating status, and horizontally scrollable Champion Classic comparisons.
- Replaced the browser datalist with starts-with autocomplete. Typing `V` only shows champion names beginning with V.
- Limited autocomplete to 12 results and added mouse, touch, Arrow Up/Down, Enter, and Escape support.
- Added Rift Shop coupon redemption.
- Added coupon `Void2027`, granting 20,000 shop tokens once per local browser profile.

## V5.1 - Champion search
- Added custom champion autocomplete using prefix matching rather than matching any part of the name.
- Improved suggestion readability and keyboard navigation.

## V5 - Progression and Lore Guess
- Added Short Lore Guess in Single and Endless modes.
- Lore clues progressively reveal region, class, most-played lane, first letter, and name length.
- Added XP and profile levels.
- Correct main answers award 10 XP; optional bonuses and first-try Lore bonuses award 5 XP.
- XP requirement starts at 100 and increases by 25 XP per level.
- Every level awards one free hint and an increasing token reward: `5 + new level x 2`.
- Added a Daily Chest with token or hint rewards.
- Added the first achievement framework and achievement rewards.
- Higher or Lower and the old Endless Quiz were marked Coming Soon and disabled.
- Fixed the hint count to update immediately after purchase, and disabled hint use at zero.

## V4.3 - Champion region and lane data
- Added bundled `champion-extra.json` for stable region and primary-lane values.
- Removed the fragile runtime position-data scrape that caused Most Played Lane to show Unknown.
- Corrected Ashe to Freljord / Bottom.
- Added deterministic lane fallback for future champions.

## V4.2 - Token economy and shop
- Correct main guesses award exactly 2 tokens.
- Correct optional skin or ability identification awards 1 extra token.
- Separated game score from shop tokens.
- Added purchasable hints for 25 tokens.
- Added Spirit Blossom design for 500 tokens.
- Added Dark Star design for 3,000 tokens.
- Added Mythic Gold design for 10,000 tokens.
- Purchased designs are permanent for the local browser profile.

## V4.1 - Floating status panel
- Added a floating Run Status panel that follows the player while scrolling.
- Panel displays mode, score, streak, round, level, XP, wallet balance, and latest reward.
- Added minimize/restore behavior and a compact mobile layout.

## V4 - Game hub and local profile
- Added Champion Classic standard and endless modes.
- Added region and most-played lane fields to Champion Classic.
- Added Skin Reveal with optional exact-skin bonus.
- Added Ability Guess single and endless modes with random rotation, mirroring, grayscale, staged reveals, and optional Passive/Q/W/E/R identification.
- Added local username/profile without email.
- Added locally stored statistics, score, streaks, token wallet, and shop themes.
- Added a floating point/reward display rather than repeated popup windows.

### V6 - Lore-first hub, Endless Quiz and animated splash atmosphere
- Moved Lore Guess to the first game and added Easy, Medium and Hard endless difficulties.
- Added a playable Endless Quiz with lore, ability, region and champion-stat questions, three lives and rising difficulty.
- Reordered Skin Reveal, Ability Guess and Champion Classic; unfinished modes are Coming Soon.
- Added slowly moving, semi-transparent random champion splash-art backgrounds.
- Added a random skin splash reveal card after correct answers and quiz answers.
- Reduced the main Skin Reveal image size and improved mobile scaling.

### V6.1 - Reliable images and manual Next
- Added image error handling with a Classic splash fallback and a clean unavailable state instead of the browser broken-image icon.
- Correct answers now wait for the player to press Next before loading another question.
- Revealed Lore clues now use a bright teal color, bold text and a bordered highlight panel.

### V6.2 - Stronger revealed-clue contrast
- Revealed Lore clues now receive a dedicated class and explicit bold markup.
- Added a bright CLUE REVEALED badge, yellow bold clue text, teal border and stronger contrast.

### V6.3 - Languages, keyboard selection and readable source
- Added English and Croatian/Serbian Latin language selection beside the Rift Recall logo.
- Added Tab and Shift+Tab navigation through champion autocomplete suggestions; Enter confirms and submits the highlighted answer.
- Increased animated splash-art background visibility while preserving foreground contrast.
- Reformatted HTML and added Croatian source comments around the main application sections.

### V6.4 - Skin crop and exact-skin bonus
- Replaced the heavy Skin Reveal blur with a clear, randomly positioned crop of the splash art.
- Wrong champion guesses gradually zoom out to reveal more of the image.
- After guessing the champion, players can identify the exact skin for +1 bonus token and 150 score.
- Skin bonus feedback now shows the correct answer and waits for the player to press Next.

### V6.5 - Typed skin bonus and no chromas
- Replaced the skin-bonus choice buttons with a searchable skin-name input.
- Added prefix autocomplete with Tab, Shift+Tab, arrow keys and Enter selection.
- Increased the initial Skin Reveal zoom from 2.45x to 3.25x so less of the splash is visible at the start.
- Filtered every skin entry containing Chroma/Chromas from round selection, suggestions and displayed answers.

### V6.6 - Clean skin names
- Removed the words Chroma and Chromas from every displayed skin name and answer.
- Skin autocomplete now searches the complete label, including the champion name.
- Typing a champion name such as Zyra shows all Zyra skin names.
- Both "Pool Party" and "Pool Party Ziggs" are accepted as the exact-skin answer.
- Duplicate skin names created by chroma variants are removed from suggestions.

### V6.7 - Browser navigation and English-only UI
- Fixed browser Back and Forward navigation while entering or leaving a challenge.
- Added History API state for Home, Play and Result screens without reloading the application.
- Removed the language flags, translation menu and Croatian/Serbian UI option.
- The interface is English-only for now.

### V6.8 - Header menu hover
- Added a gold text highlight, subtle dark-gold background, underline animation and slight lift effect to Games, Shop, Profile and Settings.
- Added the same visible styling for keyboard focus.
- Reduced Motion disables the transition animation.

### V6.9 - Game button hover effects
- Added animated gold hover and keyboard-focus effects to Easy, Medium, Hard, Play, Single, Endless, Start Run and Champion Classic buttons.
- Added a subtle light sweep, glow and lift effect without changing layout.
- Disabled Coming Soon buttons remain muted and do not animate.
- Reduced Motion disables movement and transitions.

### V6.10 - Modal closing and cleaner Skin Reveal
- Fixed the Profile/Shop/Settings close button so closing a modal reapplies the saved cursor.
- Added click-outside/backdrop closing and reliable Escape closing for modal windows.
- Removed the extra random champion skin card from Skin Reveal after the champion is guessed.
- Removed the now-useless hint button from the exact-skin bonus step, keeping the input and Next flow close together.
- Skin autocomplete now keeps only one standard parent skin label and never offers chroma variants as separate answers.

### V6.11 - Fair Skin Reveal pool
- Removed esports and team skin lines from Skin Reveal and exact-skin autocomplete, including T1/SKT, SSG, DRX, DWG/DAMWON, FPX, iG, EDG, Fnatic, G2, RNG and TPA.
- Removed generic competitive lines such as Worlds, Championship, Conqueror, Challenger, Victorious and MSI from the playable skin pool.
- Added a maintainable denylist hook for non-team splash arts where other champions dominate the image.
- Both the random round selector and bonus suggestions use the same filtered skin pool.

### V6.12 - Inline hints
- Moved revealed hints from the right-side Run Status message to a highlighted panel directly below the champion answer field.
- Added a bright HINT badge and bold yellow hint content so players immediately notice the clue.
- The no-hints message now appears in the same inline location with a direct Shop instruction.
- Run Status only confirms that the hint was revealed below the answer box.

### V6.13 - Known Bugs panel
- Added a small fixed Known Bugs panel on the left side of the site.
- Listed the current team-skin guessing issue and Champion Guess hint placement issue.
- Added minimize/expand controls and retained the selected state in localStorage.
- On smaller screens the panel moves to the lower-left corner to avoid blocking gameplay.

### V6.14 - Remove chroma suggestions and unrelated reveal cards
- Skin autocomplete now strips chroma color suffixes such as Amethyst, Catseye, Emerald and Obsidian from parent skin names.
- Suggestions are deduplicated after chroma suffix removal, so Astronaut Singed appears only once.
- Removed random champion/skin reveal cards from Lore, Ability, Champion Classic and Endless Quiz.
- Skin Reveal keeps only the actual round splash image and exact-skin input; no unrelated random skin card is appended.
