THE ALCHEMIST'S EYE | SCROLLING SITE FRAME PATCH

1. Upload images/site-border.png to the existing repository's images folder.
2. Upload site-frame.css and site-frame.js to the repository root.
3. In BOTH index.html and dive-deeper.html, add immediately after the existing style.css link:
   <link rel="stylesheet" href="site-frame.css">
4. In index.html, add after the existing app.js and shuffle-seven.js scripts:
   <script src="site-frame.js"></script>
5. Commit and hard-refresh the site.

The frame scrolls with the page, not the viewport. It uses the supplied border design, with the checkerboard center removed. The existing laboratory background is unchanged. Section borders and borders around drawn cards are removed. The Past, Present and Future headings appear when their respective cards flip. Mobile frame widths and content padding are responsive.

The site-frame.js patch expects the existing .frame.reveal or .flip-scene.revealed class added by the current card-flip animation.
