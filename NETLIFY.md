# Deploy Panchved to Netlify

Use this updated project folder as the source. Netlify reads `netlify.toml`:

- Build command: `npm run build:netlify`
- Publish directory: `.next`
- Node.js: 22

The build uses the installed Next.js package. It does not load `vite.config.ts`
or require `.openai/hosting.json`. Netlify automatically applies its Next.js adapter.

Include `app`, `public`, `scripts`, `package.json`, `package-lock.json`,
`netlify.toml`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, and
`tsconfig.next.json`. Do not upload `node_modules`, `.git`, local credentials,
or previously generated `.next`/`dist` folders as source.

Use a connected repository or a source-upload workflow that runs the build.
The `.next` folder is not a plain static drag-and-drop website.

Verify this build locally with `npm run build:netlify`, then
`npm run start:netlify`. The original Sites/local commands (`npm run build`,
`npm run start`, and `npm run dev`) remain available.
