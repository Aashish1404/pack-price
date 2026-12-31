# Pack Price

Rank grocery offers by unit price, including multipacks and different pack sizes.


## Quick start

Download and extract the repository. Open `index.html` in a modern browser and select **Try example**. All processing happens in the tab. There are no network requests, cookies or application storage. Use **Print** to save a PDF from your browser.

Use one currency and one product category per comparison. Enter the total after discounts, the size of one pack and the number of packs. For example, `Tea, 180, 250, g, 2` means 500 g for 180. Avoid commas inside names and numbers.

Compare g with kg, ml with L, or pc with pc. Rankings use unrounded floating-point values. This tool uses your entered prices and does not retrieve store offers.

## Development

Edit `core.js` for the algorithm, `app.js` for browser interactions and `style.css` for layout. Run `node test.js` with Node.js 18+ from the repository root. No packages or build step required.

To host a demo, publish the repository root as a static site with GitHub Pages. Keep the HTML, CSS and both application scripts together.

Contributions welcome. Include a small reproducible example with synthetic data and a regression test for logic changes.

## License

MIT. See [LICENSE](LICENSE).
