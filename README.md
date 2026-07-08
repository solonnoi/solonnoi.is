# solonnoi.is

My personal CV/portfolio site: [solonnoi.is](https://solonnoi.is)

React + TypeScript + Vite + Tailwind. Single page, no backend. Originally scaffolded with Lovable, since rewritten by hand.

## Running it

```sh
npm install
npm run dev      # dev server on localhost:8080
npm run build    # production build into dist/
```

## Editing content

Everything I'd actually want to change (jobs, projects, skills, contact info, copy) lives in one file: `src/data/content.ts`. The components in `src/components/` just handle layout — one per section.

The CV pdf is at `public/CV_en.pdf`, the portrait at `public/solon.jpg`.

## Deploying

Pushing to `main` triggers a GitHub Action that runs the deploy script on the server. That's it.

## There is a terminal

Press ` anywhere on the site, or click the prompt in the footer. Start with `help`. If a command tells you permission denied, you know what to do.
