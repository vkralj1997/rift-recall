# Rift Recall

A GitHub Pages-ready, endless League of Legends champion guessing game.

## Included
- Endless rounds with 3 lives
- Mixed, Abilities, Lore, and Stats modes
- Normal, Hard, and Expert difficulty
- Ability name and partial description clues
- Passive, title, lore, class, resource, and base-stat clues
- Champion autocomplete, hints, scoring, streaks, accuracy, and records
- Browser-local statistics with no account or database
- Responsive desktop/mobile layout
- Automatically loads the newest available English Data Dragon champion data

## Run locally
Because the app fetches Data Dragon, use a small local server instead of opening `index.html` directly:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Publish with GitHub Pages
1. Create a new GitHub repository, for example `rift-recall`.
2. Upload everything from this folder to the repository root.
3. Open **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then click **Save**.
6. GitHub will show the public URL after deployment.

## Update the game
Edit `index.html`, `styles.css`, or `app.js`, then commit and push. GitHub Pages redeploys automatically. Champion data itself follows Data Dragon's newest version at runtime.

## Important Riot requirement
Before publicly serving players, review and register the product in the Riot Developer Portal. Keep Riot's required legal boilerplate visible. This project includes it in the Settings dialog.

Rift Recall isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games, and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
