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
