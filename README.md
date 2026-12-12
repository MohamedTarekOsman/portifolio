# Mohamed Tarek Osman - Portfolio

My personal portfolio site. It has five pages: a home page with an intro and social links, a skills page (tech stack plus a GitHub contribution graph), a projects page with live demos and repo links, a resume page that renders my CV with a download button, and a contact form.

**Live site:** https://portifolio-amber-nine-22.vercel.app/

## Built with

- React 17 (Create React App 5)
- React Router 6
- Bootstrap 5 with React-Bootstrap
- react-icons, react-pdf, react-tsparticles, typewriter-effect, @emailjs/browser

## Run it locally

You need Node.js 16 or newer.

```bash
npm install
npm start
```

`npm start` runs the app in development mode at [http://localhost:3000](http://localhost:3000). The page reloads when you edit a file.

```bash
npm run build
```

`npm run build` makes an optimised production build in the `build/` folder.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/App.js` | Routes and page layout |
| `src/components/Home/` | Hero section, typewriter, intro, social links |
| `src/components/About/` | Skills page: tech stack icons and GitHub calendar |
| `src/components/Projects/` | Project cards |
| `src/components/Resume/` | CV viewer and download |
| `src/components/contact/` | Contact form (EmailJS) |
| `src/Assets/` | Images and the CV PDF |
| `public/index.html` | Page metadata, Open Graph and Twitter card tags |

## Deploy

The site is deployed on Vercel from the `main` branch. Pushing to `main` publishes it; other branches get preview deployments.

It builds on Node.js 22.x. The project was pinned to the retired Node.js 20.x runtime until December 2026, which made every build fail seconds after cloning.

## Credit

This site started from the open-source portfolio template by **Soumyajit Behera**: [github.com/soumyajit4419/Portfolio](https://github.com/soumyajit4419/Portfolio). It is MIT licensed and the licence requires keeping this credit. The layout and component structure come from that template; the content, styling changes and fixes here are mine.
