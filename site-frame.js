/* Reveals each position heading as its card flips. */
(() => {
  const cards = document.getElementById('cards');
  if (!cards) return;
  const update = () => {
    cards.querySelectorAll('.card').forEach(card => {
      if (card.querySelector('.frame.reveal, .flip-scene.revealed')) card.classList.add('label-revealed');
    });
  };
  const observer = new MutationObserver(update);
  observer.observe(cards,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  update();
})();
