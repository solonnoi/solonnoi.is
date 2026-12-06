# Design skills

Third-party Claude skills vendored into this repo, so any Claude session working on the site picks them up automatically.

| Folder | Source | Commit | License |
|---|---|---|---|
| `emil-design-eng`, `animate`, `choreograph` and the other animation skills | [emilkowalski/skills](https://github.com/emilkowalski/skills) | `f2a50de` | MIT (`LICENSE-emilkowalski`) |
| `impeccable` | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) (`plugin/skills/impeccable`) | `2c8eadf` | Apache 2.0 (`LICENSE-impeccable`) |
| `design-taste-frontend` | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (`skills/taste-skill`) | `952435f` | MIT (`LICENSE-taste-skill`) |

## What was left out

The taste skill ships about 27 MB of stock photographs and demo images (`.jpg`, `.webp`, `.png`) for building client sites. They are left out here to keep the repo small. Its rules, references, scripts, icons and CSS kit are all present. If a task ever needs its photo library, copy the full folder from the source repo.

## Notes

- `impeccable/scripts/impeccable` downloads its engine binary on first run. It is never committed.
- The taste skill declares a Stop hook that runs its finish gate (`scripts/gate.mjs`, needs Node 22+ and Chrome). It only does anything once a build has armed it.
- These files are not part of the site build: Vite only reads `src/` and `public/`.

## Updating

Clone the source repo, replace the folder here with the new one, and update the commit in the table.
