THE ALCHEMIST'S EYE | GITHUB PAGES
Copy the contents of the site folder into the repository root.
The supplied 78-row CSV is at data/cards.csv; your existing 78 card images remain at images/cards/.
The card back must be named images/cards/Card Back.png. Card face images are resolved by removing leading Roman numerals or card numbers from CSV names, with .png extension.
The Queen of Cups border is used directly as a CSS border-image on the title, forms, reading panels and card sections. The supplied card's center artwork is not used in these borders.
The animation contains 78 individual DOM cards in a single interlaced stacking context: a bridge riffle, followed by a split and interlaced cut, then three-card reveal.
The Android app wrapper that loads your hosted website will reflect these changes once deployed.
