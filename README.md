<div align="center">
  <img src="./public/macbook.png" alt="macOS Portfolio icon" width="80" height="80" />

# macOS Portfolio

**Daniel Wambua's interactive portfolio, built as a macOS-inspired desktop.**

[Portfolio](https://portfolio.havocsec.me) · [Blog](https://havocsec.dev)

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

In Project Settings → Build and Development Settings → Framework Settings, select **Next.js** (not Vite) and leave the Output Directory override off. If this project was previously configured for the Vite version, its default output is `dist`, which is not correct for this app.

### Configuration

- `GROQ_API_KEY` enables Siri's AI responses. Keep it server-side.
- `NEXT_PUBLIC_TMDB_API_KEY` enables movie and TV data in the Apple TV app.
- `NEXT_PUBLIC_JAMENDO_CLIENT_ID` provides music data. Replace the sample ID in `.env.example` with one from your Jamendo developer application.
- Set `NEXT_PUBLIC_GROQ_TTS_ENABLED=true` to use Groq Orpheus voice (Diana) instead of browser speech. Accept the Orpheus terms first; set this flag and `GROQ_API_KEY` in Vercel's Production environment, then redeploy. Keep the API key server-side.
- `SITE_URL` sets the preferred public URL for canonical links and the sitemap; set it to `https://portfolio.havocsec.me` in Vercel's Production environment.

See [`.env.example`](./.env.example) for the remaining optional settings. Public profile and project links live in [`src/constants/env.js`](./src/constants/env.js).

### Jamendo setup

1. Sign in to the [Jamendo Developer Portal](https://devportal.jamendo.com/) with your existing Jamendo account.
2. Create an application and copy its `client_id`.
3. Set `NEXT_PUBLIC_JAMENDO_CLIENT_ID` in `.env.local` or Vercel's Production environment, then rebuild/redeploy.

The portfolio only uses Jamendo's public music catalog, so it does not need your Jamendo user ID or OAuth login. If another integration needs your numeric user ID, use the [Jamendo users API](https://developer.jamendo.com/v3.0/users) with your client ID and Jamendo username; the response's `results[0].id` is the user ID.

## Useful Commands

```bash
npm run dev       # Start the development server
npm run build     # Build for production
npm run start     # Run the production build
npm run lint      # Check the source with ESLint
npm run check     # Run formatting and lint checks
```

## Credits & Acknowledgments

- macOS interface inspiration from Apple
- [Kuldeep Rajput](https://github.com/kuldeeprajput-dev) for contributions to the original project’s core architecture
- [ImgBot](https://imgbot.net/) for optimizing project images
- [Jamendo](https://www.jamendo.com/) for music data
- [wttr.in](https://wttr.in/) for weather data
- [OpenStreetMap](https://www.openstreetmap.org/) and [Nominatim](https://nominatim.org/) for maps and geocoding
- [TMDB](https://www.themoviedb.org/) for movie and TV data
- [Groq](https://groq.com/) for Siri AI
- [GSAP](https://gsap.com/) for animations
- [xterm.js](https://xtermjs.org/) for the terminal app

## License

This project is available under the [MIT License](./LICENSE).

---

## Support & Feedback

If you find this project helpful, please consider giving it a ⭐ star on [GitHub](https://github.com/Daniel-wambua/MacOS_Portfolio)!
