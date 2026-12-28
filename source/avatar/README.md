# Avatar bundle

`assets/js/originkit-avatar.js` is `@originkit/avatars` 0.3.0 bundled into one browser script with esbuild. It registers the `<originkit-avatar>` custom element used in the Home hero.

To rebuild it:

```sh
npm install @originkit/avatars@0.3.0 esbuild
npx esbuild entry.js --bundle --minify --format=iife --outfile=../../assets/js/originkit-avatar.js
```

`entry.js` in this folder is the whole entry point.

The face settings (mouth, eyebrows, eyes, skin) are set in `index.html` on the `<originkit-avatar>` element's `overrides` attribute.
