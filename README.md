# Hola Saathi website

Static site. Everything visitors see is in `public/`. `vercel.json` tells Vercel to serve that folder as it is, without a build.

## Add to the existing project

1. Copy the `public` folder and `vercel.json` into the project's main folder (where `package.json` is). Merge with the existing `public` folder and replace files with the same name. Keep `public/policies`, which holds the policy PDFs.
2. Commit and push, or run `npx vercel --prod`.

## Settings

Links are in `const LINKS` at the top of `public/app.js`: app stores, social pages, contact form endpoint, Saathi sign-up address, GST and D&B logo images.

The contact form posts JSON (`name`, `email`, `topic`, `message`) to `formEndpoint`. While that is blank, it prepares an email instead.
