THE ALCHEMIST'S EYE | GITHUB PAGES

Copy the CONTENTS of tarot-site/ to the repository ROOT.
Your provided 78-row CSV is already included at data/cards.csv.
The site expects card images in a repository ROOT folder named images/cards/.
The shuffle and flip animation use images/cards/Card Back.png (case-sensitive).
Card face images default to images/cards/<CSV Card name without leading Roman numeral or number>.png. Examples: 0. The Fool -> images/cards/The Fool.png; I. The Magician -> images/cards/The Magician.png.
If your filenames differ, change the path construction in app.js and details.js, or add a matching Image column to the CSV.
Enable GitHub Pages under Settings > Pages, main branch, /(root).
Main page: index.html; details page: dive-deeper.html.
Donation: https://buymeacoffee.com/thebluealchemist
Cinzel uses Google Fonts.
The CSV is embedded in this package, but card images and Card Back.png must already exist in your GitHub repository.

Visitors do not upload any files. The site loads only the repository's data/cards.csv and images/cards/ artwork.
Birthdate and question/intention are optional; the Alchemist's Insights text uses them when entered. Birthdate contributes a numerology-inspired life-path theme. Inputs are not sent to a server.

Reversal chance is fixed at 50% per drawn card; no visitor control is shown.
