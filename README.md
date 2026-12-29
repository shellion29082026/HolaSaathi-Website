# Hola Saathi website

Static site. No build step, no dependencies.

## Before you deploy

Copy the three policy PDFs from the current site into `policies/`, with the same file names:

- HolaSaathi_Terms_and_Conditions.pdf
- HolaSaathi_Privacy_Policy.pdf
- HolaSaathi_Cancellation_Refund_Policy.pdf

## Deploy on Vercel

Command line: run `npx vercel` in this folder for a preview, then `npx vercel --prod`.

Git: push this folder to a repository and import it in Vercel. Framework preset: Other. Leave the build command and output directory empty.

Check the preview address first, then move the holasaathi.com domain to this project.

## Settings

Links are in `const LINKS` at the top of `app.js`: app stores, social pages, contact form endpoint, Saathi sign-up address, GST and D&B logo images.

The contact form posts JSON (`name`, `email`, `topic`, `message`) to `formEndpoint`. While that is blank, it prepares an email instead.
