THE ALCHEMIST'S EYE - 7-CARD SHUFFLE PATCH

1. Upload shuffle-seven.js and shuffle-seven.css to your repository ROOT (beside app.js and style.css).
2. In index.html, inside <head> after the existing style.css link, add:
   <link rel="stylesheet" href="shuffle-seven.css">
3. In index.html, immediately AFTER <script src="app.js"></script>, add:
   <script src="shuffle-seven.js"></script>
4. Commit and reload your website with Ctrl+F5.

This replaces only the shuffling behavior. It retains your existing Queen of Cups borders, card-back image, CSV, zodiac interpretation, three-card draw, and Dive Deeper page.
The seven visible cards all use images/cards/Card Back.png. The three drawn cards remain unique and are selected from the full 78-card deck.
If the script is loaded before app.js, the patch will not work. Keep the order above.
