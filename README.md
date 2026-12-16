# CCDI website (React + Vite)

Website of the Cercle Congolais de Droit International (CIU): Home, À propos, Membres, Certificats, Galerie.

## Run it
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist (upload this folder to any static host)
npm run preview    # test the production build locally
```

### Shared hosted admin
The admin page at `/#/admin` uses a Node server and stores events and certificates in `data/content.json`.
Set a password before starting it:

```bash
npm run build
ADMIN_USERNAME=admin ADMIN_PASSWORD='choose-a-long-password' npm start
# http://localhost:8787
```

For local development, run the API and Vite in separate terminals:

```bash
ADMIN_PASSWORD='choose-a-long-password' npm run dev:server
npm run dev
```

Deploy the built application to a Node-capable host and set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in the host environment. Keep `data/content.json` on persistent disk because it is the shared database.

## Project structure
```
src/
├── main.jsx                  entry point + CSS imports
├── App.jsx                   routes (HashRouter)
├── pages/                    one file per page
│   ├── Home.jsx  About.jsx  Members.jsx  Gallery.jsx
│   └── Certificates.jsx      search → results → certificate flow
├── components/
│   ├── layout/               Header, Footer, CertificateFooter, Layout
│   ├── ui/                   Button, SectionTitle, DashedCurve, DomainGrid, JoinBanner
│   ├── home/                 Hero, Welcome, TeamCarousel, Events, Newsletter
│   ├── members/              MemberCard
│   ├── gallery/              Lightbox
│   └── certificates/         SearchStep, ResultsStep, CertificateStep, EventPicker, CertificateIntro
├── data/                     content lives here (edit text/photos without touching components)
│   ├── members.js  events.js  domains.js  gallery.js  certificates.js
├── utils/                    calendar.js, text.js, membership.js
├── styles/                   variables.css (colours/fonts), base, layout, home, pages, certificates
└── assets/images/            logo, hero, members, gallery, events, partners
```

## Things to edit
- **Colours / fonts:** `src/styles/variables.css`
- **Members, events, domains:** files in `src/data/`
- **Gallery photos:** add images to `src/assets/images/gallery/`, then import them in `src/data/gallery.js`
- **Certificates:** `src/data/certificates.js` holds DEMO participants. Replace with your real list (or call an API).
  The QR value is in `CertificateStep.jsx` (`qrValue`): replace it with your real verification URL.
- **"Devenir membre" button:** `src/utils/membership.js` (currently an alert → link your membership form)
- **Newsletter:** `src/components/home/Newsletter.jsx` (TODO: connect to your email provider)
