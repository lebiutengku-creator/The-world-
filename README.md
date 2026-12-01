# The Worlds — Android-first life simulation

Version 1.0 starter project. Interface language: English. Visual theme: red, black and gold.

## What is included
- Intro screen: THE WORLDS / TAP ANYWHERE TO CONTINUE.
- Main dashboard HUD: wallet, bank, health, energy, reputation, followers, occupation, age and day/time.
- Main sections: Activities, Shopping, Relationships, Education / Task, Social, Business, Properties, Finance & Trade, Statistics and History.
- 40 abstract fictional crime-story missions with risk and consequences. These are narrative events only; no real-world instructions for violence, weapons, drugs, identity theft or evading law enforcement.
- 35 lifestyle, career and social activities; 20 legal job options.
- 30 fictional social apps with posting, likes and follower growth.
- Relationship records, family tree foundation, NPC conversation templates, marriage and descendants story options.
- Company registration, employee hiring, property purchases, rent collection, finance, virtual markets, settings and RM 100 billion cheat.
- Procedural catalogue generator with over 2 million deterministic virtual product variants across fashion, property, vehicles, business and collectibles. Variants are generated on demand instead of storing millions of redundant rows.

## Honest limitations
This is a substantial playable prototype, not a finished commercial-scale online game. AI API, real stock market feeds, cloud accounts, server database, true family-generation simulation, and online/offline sync require backend services and are not falsely represented as already connected. Stock market screen currently uses fictional sample values. NPC dialogue is local template-based in offline mode.

## Run
Requires Node.js:
```bash
npm install
npm run dev
```
Open the Vite local address in a browser.

## Build web assets
```bash
npm run build
```

## Android APK
```bash
npm install
npm run build
npx cap add android
npx cap sync android
```
Open the generated Android project in Android Studio and build a debug APK. Android Studio or a cloud Android build runner is required for APK compilation. A phone-only workflow can edit and push code through GitHub's web interface or a browser IDE, but a cloud build workflow must be configured for APK output.

## Architecture
- `src/engine.js`: deterministic game state and economic rules.
- `src/catalog.js`: procedural item catalogue.
- `src/main.js`: user interface and action routing.
- `tests/engine.test.js`: core economy and state tests.
- `tests/ui-actions.test.js`: action route coverage inventory.

## Safety design
The game may include mature fictional crime themes, fictional rivalries, police investigations, court and rehabilitation arcs, and abstract consequences. It intentionally avoids operational guidance or interactive instructions for real-world drug dealing, weapons use, identity theft, assassination or harming people. Personal security staff are represented as protective services, not hitmen.
