# Sonny & Selma – invite site

Password-protected, single-page wedding dinner invitation (Swedish).

Only the **encrypted** `index.html` is committed. The readable source (`src/`) and the
images (`images/`) are in `.gitignore` and stay on this computer.

## Rebuild / change password

```
npm install        # first time only
npm run encrypt    # asks for the password, then writes the encrypted index.html
```

`npm run encrypt` embeds `images/*.jpg` into `src/index.html` as base64, then encrypts it
with StatiCrypt using `password_template.html` (the Swedish password screen).

## Files

- `index.html` – encrypted page (the only page that goes online)
- `password_template.html` – password screen look and texts
- `build.mjs` – embed images + encrypt
- `.staticrypt.json` – StatiCrypt salt (not secret)
