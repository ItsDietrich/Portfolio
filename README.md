# Dietrich Dait — Portfolio

React + TypeScript + Vite. Designed as a circuit board: purple solder mask, silkscreen type, gold pads.

```sh
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
```

## Editing content

Everything lives in `src/data.ts`:

- **Projects:** add entries to `projects`. Empty slots show as "DNP" (do not populate) footprints; `SLOTS` sets how many appear.
- **Stack:** `stack` groups become pins on the chip (`L`/`R` = side).
- **Contact:** set an `href` to connect a pin; `null` shows it as NC (not connected).
