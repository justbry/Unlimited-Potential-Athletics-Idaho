# Unlimited Potential Athletics Website

Astro 6 static website with Sveltia CMS content editing for Unlimited Potential Athletics.

## Local Development

```sh
npm install
npm run dev
```

Preview a production build:

```sh
npm run build
npm run preview
```

## CMS

The CMS is available at `/admin`.

Sveltia CMS is configured for the GitHub backend with direct personal access token login. Before deployment, update `public/admin/config.yml`:

- Confirm the GitHub repository remains `justbry/Unlimited-Potential-Athletics-Idaho`.
- Keep `branch: main` unless the production branch changes.
- Replace the placeholder donate URL in `src/content/siteSettings/main.json`.

Media uploaded through the CMS is stored in `public/uploads` and served from `/uploads`.

## Content

Editable launch content lives in:

- `src/content/siteSettings/main.json`
- `src/content/programs`
- `src/content/events`
- `src/content/volunteer/main.md`
- `src/content/partners`

Temporary image assets were cropped from the provided brochure and can be replaced in `public/images`.
