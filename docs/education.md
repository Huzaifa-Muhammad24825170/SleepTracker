# Education Module

## Why this module exists
The Education section gives users short, practical sleep science lessons so they can understand the reason behind app habits.

## Module structure
- `Education` is a dedicated main tab section.
- The tab shows a list of topic cards.
- Each card opens a dedicated topic page with three clear sections:
  - Why it matters
  - Key points
  - How this connects to features in the app

## Content and rendering
- Topic content is stored as structured local data in `lib/education/topics.ts`.
- The model is defined in `lib/education/types.ts`:
  - `id`
  - `title`
  - `description`
  - `sections[]`
- UI screens render sections dynamically from the model, not hardcoded paragraphs.

## Offline and privacy
- Education content is bundled with the app and works offline.
- No network call is required to load education topics.
