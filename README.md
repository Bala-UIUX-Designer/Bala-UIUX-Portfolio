# Bala Subramani — Design Portfolio

A responsive React + Vite portfolio.

## Run in VS Code
1. Extract the source ZIP, open this project folder in VS Code.
2. Ensure Node.js 20+ is installed.
3. Open Terminal and run `npm install`.
4. Run `npm run dev`, then open the localhost address.
5. To create a production build, run `npm run build`.
6. Vercel can deploy the project with Vite as the framework and `dist` as
   the output directory.

## Personalize
- Edit `src/content.js` to add your actual professional email, LinkedIn,
  Behance, resume path, case study text and project descriptions.
- Replace the concept previews in `src/main.jsx` with actual screenshots.
- Replace `public/assets/bala-profile.txt` with your verified resume/PDF,
  and update the resume path to match.
- Edit design tokens in `src/styles.css` to tune colors and typography.
- A professional email address is not configured in this draft: the
  contact dialog copies the visitor's composed message. Setting the email
  opens the visitor's mail app. No backend captures messages.
- Generated moon hero image: `public/assets/planet.webp`.
- SVG icons are interface glyphs; other project mockups are editable CSS.
- Fonts default to Space Grotesk / DM Sans and use system fallbacks if
  the Google Fonts request is unavailable.

## Included
Project category filtering, case-study dialogs, responsive navigation,
dark/light mode with local preference storage, profile download, a contact
message composer, keyboard-friendly controls, and reduced-motion support.
