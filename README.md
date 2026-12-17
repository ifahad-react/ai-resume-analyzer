# AI Resume Analyzer (Resumind)

An AI-powered resume analyzer. Upload a PDF resume, optionally add the job you are applying for, and get instant feedback with an ATS score and detailed improvement tips.

**Live demo:** https://ai-resume-analyzer-two-self.vercel.app

## Signing in

Sign-in is handled by [Puter](https://puter.com). A Puter account is free and takes a few seconds to create. When you open the demo, a Puter prompt appears; click **Continue** and sign in or sign up.

Puter signs you in through a pop-up window, so your browser must allow pop-ups for the site. If nothing opens when you click **Log in**, allow pop-ups for the demo site (in Chrome, open `chrome://settings/content/popups` and add the site to the allowed list) and try again.

The app is a fully client-side single-page app with no backend and no API keys of its own. Under Puter's user-pays model, AI usage and cloud storage are billed to the signed-in user's own Puter account, so nothing is charged to the developer.

## Features

- Drag-and-drop PDF upload (PDF only, up to 20 MB)
- Optional company name, job title and job description to tailor the feedback to a specific role
- AI analysis through Puter.js that returns structured JSON feedback:
  - Overall score
  - ATS score with tips
  - Scored categories: Tone & Style, Content, Structure and Skills, each with "good" and "improve" tips and detailed explanations
- Resume preview image generated from the PDF in the browser
- Dashboard that lists all analyzed resumes with their scores
- Resume review page with color-coded score badges, score gauges and expandable category details
- Clear status messages during analysis and readable errors when something fails
- Resume files and results are stored in the user's own Puter account (cloud file storage and key-value store)
- Built-in `/wipe` page to delete the app's stored data

## Screenshots

<!-- Add screenshots to a `screenshots/` folder and reference them here, for example: ![Home](screenshots/home.png) -->

_Screenshots coming soon._

## Tech stack

- [React 19](https://react.dev/) and [React Router 7](https://reactrouter.com/) (SPA mode, `ssr: false`)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Zustand](https://zustand.docs.pmnd.rs/) for state management
- [Puter.js](https://docs.puter.com/) for authentication, AI, file storage and key-value storage
- [pdf.js](https://mozilla.github.io/pdf.js/) (`pdfjs-dist`) to render the PDF preview
- [react-dropzone](https://react-dropzone.js.org/) for file upload
- Deployed on [Vercel](https://vercel.com/) as a static site

## Getting started

Requirements: Node.js 20 or later.

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

### Scripts

| Command             | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the development server                 |
| `npm run build`     | Create a production build in `build/client`  |
| `npm run typecheck` | Generate route types and run the TypeScript compiler |

## Deployment

The project is configured for Vercel through `vercel.json`: it builds with `npm run build`, serves `build/client`, and rewrites all routes to `index.html` so page refreshes work on nested routes such as `/resume/:id`.
