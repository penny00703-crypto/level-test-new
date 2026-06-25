# 51Talk English Level Test

This is a static snapshot of the English level test currently published at:

https://6a2004e83f69391b151c756c--famous-pixie-7097de.netlify.app/

## Files

- `index.html` - page shell
- `style.css` - all page styles
- `questions-data.js` - level test question bank and data
- `script.js` - test flow, scoring, language switching, and result export logic
- `assets/` - logo and page images

## Run Locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8765
```

Then visit:

```text
http://localhost:8765/
```

## Deploy

This project does not require a build step. Push the files to GitHub and enable GitHub Pages from the repository settings, or deploy the repository directly to Netlify.
