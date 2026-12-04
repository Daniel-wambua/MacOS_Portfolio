<div align="center">
  <img src="./public/macbook.png" alt="macOS Portfolio icon" width="80" height="80" />

# macOS Portfolio

**Daniel Wambua's interactive portfolio, built as a macOS-inspired desktop.**

[Portfolio](https://macfolio.havocx.me) · [Blog](https://havocsec.dev)

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-3-88CE02?logo=greensock&logoColor=black)](https://gsap.com/)
[![Zustand](https://img.shields.io/badge/Zustand-5-433E38)](https://zustand.docs.pmnd.rs/)
[![Immer](https://img.shields.io/badge/Immer-11-00E7C3)](https://immerjs.github.io/immer/)
[![Lucide](https://img.shields.io/badge/Lucide-Icons-F56565)](https://lucide.dev/)
<br />
[![React PDF](https://img.shields.io/badge/React_PDF-10-CC3E3E)](https://github.com/wojtekmaj/react-pdf)
[![xterm.js](https://img.shields.io/badge/xterm.js-5-222222)](https://xtermjs.org/)
[![Groq](https://img.shields.io/badge/Groq-AI-F55036)](https://groq.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
</div>

---

## About

Explore Daniel's work through project folders, app windows, a dock, and desktop widgets. The interface includes a mobile layout while keeping the feel of a macOS desktop.

## Video Walkthrough

<!-- Upload the video to GitHub and paste its generated link here. -->

https://github.com/user-attachments/assets/905d6356-7435-469f-bf9e-114680374458

## Features

- Explore BlackBook MCP, Vanta, CyberHub, and Daniel's personal CV
- Move folders, windows, widgets, and dock icons around the desktop
- Change wallpapers and add or resize widgets from the desktop menu
- Explore the résumé, terminal, notes, weather, maps, photos, and music apps
- Save a screenshot from the desktop menu bar
- Use the Groq-powered Siri assistant and the mobile interface

## Built With

- **App and styling:** Next.js 16 App Router, React 19, JavaScript, and Tailwind CSS 4 build the desktop and mobile interfaces.
- **Motion and state:** GSAP and Draggable handle movement; Zustand and Immer manage desktop and app state.
- **Interface details:** Lucide React supplies icons, Day.js handles dates, and clsx combines conditional CSS classes.
- **Desktop apps:** xterm.js powers the terminal, react-pdf displays the résumé, and html2canvas creates downloadable desktop screenshots.
- **External data:** Groq powers Siri; TMDB, Jamendo, wttr.in, OpenStreetMap, and Nominatim support the media, weather, and map apps.
- **Code quality:** ESLint, Prettier, Husky, and lint-staged support local checks and formatting.

## Run Locally

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/Daniel-wambua/MacOS_Portfolio.git
cd MacOS_Portfolio
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The core desktop runs without adding API keys. Configure the optional services below for their related features.

## Deploy to Vercel

Use the Next.js framework preset and its default output handling. If this Vercel project was previously configured for the Vite version, clear the custom Output Directory override (for example, `dist`) in Project Settings → Build and Development Settings.

### Configuration

- `GROQ_API_KEY` enables Siri's AI responses. Keep it server-side.
- `NEXT_PUBLIC_TMDB_API_KEY` enables movie and TV data in the Apple TV app.
- `NEXT_PUBLIC_JAMENDO_CLIENT_ID` provides music data; create your own Jamendo app and set its client ID.
- Set `NEXT_PUBLIC_GROQ_TTS_ENABLED=true` to use Groq's Diana voice instead of browser speech. Accept the Orpheus terms first, then set the flag and `GROQ_API_KEY` in Vercel's Production environment.
- The production canonical URL, sitemap, and social metadata use `PORTFOLIO_URL` in
  `src/constants/env.js` (`https://macfolio.havocx.me`). `SITE_URL` is an optional local override.

See [`.env.example`](./.env.example) for the remaining optional settings. Public profile and project links live in [`src/constants/env.js`](./src/constants/env.js).

### Jamendo setup

1. Sign in to the [Jamendo Developer Portal](https://devportal.jamendo.com/) and register an application.
2. Open that application in the portal and copy its **client ID**. This is an application identifier, not the numeric user ID shown on your Jamendo profile.
3. Set the client ID as `NEXT_PUBLIC_JAMENDO_CLIENT_ID` in `.env.local` or Vercel's Production environment, then rebuild or redeploy.

The music app uses Jamendo's public catalog, so it does not need your Jamendo user ID or an OAuth login. The client ID identifies your application; it does not control which tracks or languages the API returns. The Pop and Reggae categories filter Jamendo's genre tags, and the catalog does not guarantee a track's lyric language. If another integration needs your numeric user ID, look it up through the [Jamendo users API](https://developer.jamendo.com/v3.0/users) using your username and client ID.

## Useful Commands

```bash
npm run dev       # Start the development server
npm run build     # Build for production
npm run start     # Run the production build
npm run lint      # Check the source with ESLint
```

## Credits & Acknowledgments

- macOS interface inspiration from Apple
- [Jamendo](https://www.jamendo.com/) for music data
- [wttr.in](https://wttr.in/) for weather data
- [OpenStreetMap](https://www.openstreetmap.org/) and [Nominatim](https://nominatim.org/) for maps and geocoding
- [TMDB](https://www.themoviedb.org/) for movie and TV data
- [Groq](https://groq.com/) for Siri AI
- [GSAP](https://gsap.com/) for animations
- [xterm.js](https://xtermjs.org/) for the terminal app
- [Kuldeep Rajput](https://github.com/kuldeeprajput-dev) for the original project architecture and foundation
- [ImgBot](https://github.com/marketplace/imgbot) for optimizing project images

## License

This project is available under the [MIT License](./LICENSE).

---

## Support & Feedback

If you find this project helpful, please consider giving it a ⭐ star on [GitHub](https://github.com/Daniel-wambua/MacOS_Portfolio)!
