(() => {
  // Desktop retains its designed line breaks. On mobile keep paragraphs,
  // remove one-off forced wraps, and bind Russian short words to the next word.
  const mobile = matchMedia('(max-width:899px)');
  const selector = '.site .heading,.site .copy,.site .subheading,.site .manifesto-text,.site .hero-subtitle span,.site .hero-note,.site .final-note,.site .footer-copy,#situations .thought,#situations .chat-message,.site .phone-caption,.site .phone-action,#access-dialog h2,#access-dialog p:not(#form-status),#access-dialog .consent span';
  const shortWord = /(?<![\p{L}\p{N}])((?:в|во|к|ко|с|со|у|о|об|обо|на|по|за|из|от|до|без|для|над|под|при|про|перед|через|между|около|и|а|но|не|ни|или)) +(?=[«„(\p{L}\p{N}])/giu;
  function bindWords(text) {
    return text.replace(shortWord, '$1\u00a0');
  }
  const entries = Array.from(document.querySelectorAll(selector), el => {
    const original = el.innerHTML;
    const tpl = document.createElement('template');
    // Preserve true paragraph breaks, but remove single manually inserted line breaks.
    tpl.innerHTML = original.replace(/(?:<br\s*\/?\s*>\s*){2,}/gi,'<br><br>').replace(/(?<!<br>)<br\s*\/?\s*>(?!<br>)/gi,' ');
    const walker = document.createTreeWalker(tpl.content, NodeFilter.SHOW_TEXT);
    while(walker.nextNode()) walker.currentNode.nodeValue=bindWords(walker.currentNode.nodeValue);
    return {el, original, adapted:tpl.innerHTML};
  });
  let previous;
  function update(){
    if(previous===mobile.matches)return;
    previous=mobile.matches;
    for(const entry of entries) entry.el.innerHTML=previous?entry.adapted:entry.original;
  }
  mobile.addEventListener?.('change',update);
  update();
})();
