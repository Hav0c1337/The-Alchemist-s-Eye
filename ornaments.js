function decorateOrnaments(root=document){
  root.querySelectorAll('.ornate:not([data-decorated])').forEach(panel=>{
    panel.dataset.decorated='true';
    for(const side of ['tl','tr','bl','br']){
      const ornament=document.createElement('span');
      ornament.className='alchemy-corner corner-'+side;
      ornament.setAttribute('aria-hidden','true');
      panel.appendChild(ornament);
    }
  });
}
decorateOrnaments();
