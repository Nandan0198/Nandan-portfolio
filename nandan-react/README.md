# Nandan Kumar | React portfolio

A static React and Vite site with local fonts and artwork. No application server, API key, analytics, or paid add-on is required.

## Development

Use Node 22.12+ and npm. Run `npm ci`, then `npm run dev`.
Run `npm run build` to create `dist`. Use `npm run preview` to test the production build locally.

- Update projects, dates, profile links and skills in `src/data.js`.
- Edit the introduction and LeetCode figure in `src/main.jsx`. The figure comes from the résumé and is not automatically refreshed.
- The visual layouts are in `src/style.css` and illustrations in `src/art.jsx`.
- Portraits in `public/` are AI-assisted adaptations of supplied posters. To swap them, use transparent WebP cutouts with the same proportions.
- The public PDF omits the phone number. Check personal details before replacing it.
- Local font, icon and library notices are under `public/licenses`. GitHub and LinkedIn marks are from Font Awesome Free.

## Publishing changes

In Netlify, open the existing nandan-kumar-dev project, go to Deploys, and upload the built dist folder. This manual deployment does not automatically update when local files change. For Git-based deployment on Netlify or Vercel, use the repository root as the project root, npm run build as the build command and dist as the publish folder. The configuration files are included.

Stay within the free plan's usage limits. No custom domain is needed.
