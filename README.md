# Devendra Kalmodiya: Portfolio

React, Vite, Tailwind CSS, Motion and Lucide. Frontend only.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Edit content

- All content: `src/data/portfolio.js`
- Resume: replace `public/resume.pdf`
- Project screenshot: add it to `public/`, then set `image: "/name.webp"`
- Project links: replace the `ADD_..._URL` values
- New project: copy a project object and give it a unique `id`

## Netlify

- Base directory: project root
- Build command: `npm run build`
- Publish directory: `dist`
