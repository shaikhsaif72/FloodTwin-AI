# FloodTwin AI | SquareRoot

Webathon 3.0 · Problem Statement 22

An interactive, browser-based drainage scenario simulator for the Hindmata junction pilot concept in Mumbai. The map and municipal junction reference are real; the three test cells, rainfall, drainage and outlet factors are hypothetical. This prototype is not an operational flood warning system or a trained ML model.

## Run locally

Extract the ZIP and open `index.html` in a browser. No installation, backend, API key or build command is necessary.

## Publish with GitHub Pages

1. Sign in to GitHub and create a public repository named `FloodTwin-AI`.
2. In the repository, choose **Add file → Upload files**.
3. Upload the extracted files at the repository root, including `index.html`, both JavaScript files, the CSS file and the map image. Do not upload the ZIP itself. Include this README; the empty `.nojekyll` file is optional for this simple site.
4. Commit the files to the main branch.
5. Open **Settings → Pages**. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. Wait for the deployment to finish. Open the URL shown in Settings → Pages. It will typically be `https://YOUR-USERNAME.github.io/FloodTwin-AI/` (replace YOUR-USERNAME with your actual account).
7. Test the sliders, cell selection, feedback and reset on the published URL. Confirm that it opens without sign-in before replacing the presentation link and QR code.

Official documentation: https://docs.github.com/en/pages/quickstart

## Files

| File | Function |
|---|---|
| index.html | Page structure, base styles, dashboard and attribution |
| polish.css | Responsive styling and visual refinements |
| scenario.js | Input bounds, one-hour water balance, stress and ranking |
| app.js | UI updates, chart, cell selection, reset and temporary feedback |
| hindmata-map.jpg | OpenStreetMap extract with location reference |
| .nojekyll | Optional marker for static publishing |

## Demo verification

Default Cell B: 70 mm rain in one hour, 40% available capacity, 75% outlet factor. Initial storage 10 m³; current storage 103 m³; restored storage 22 m³; reduction 81 m³. Stress changes from high to low. Reduce rain to 65 mm and Cell A moves ahead of B in the ranking. Reset returns to the default scenario.

Inspection feedback is held in memory and clears on reset or reload. No real inspection history, live monitoring or trained model is included.

## Sources

Map © OpenStreetMap contributors (https://www.openstreetmap.org/copyright). Preserve this attribution on the website. The location reference is from MCGM signal works tender, p. 65: https://www.mcgm.gov.in/irj/go/km/docs/documents/Tenders/ETH/ETH_7000008816_071221.pdf#page=65
