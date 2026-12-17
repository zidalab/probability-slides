/* Reveal handles viewport scaling. Fit inherited dense content within its slide. */
function fitSlideContents() {
  document.querySelectorAll('section.slide.present > .slide-content').forEach(body => {
    body.style.transform = '';
    if (body.parentElement.dataset.kind === 'standalone' || ['1','2','4','5','6','7'].includes(body.parentElement.dataset.chapter)) return;
    body.querySelectorAll('.position-block').forEach(block => {
      const inner = block.querySelector('.position-content');
      inner.style.transform = '';
      const ratio = Math.min(1, block.clientHeight / Math.max(inner.scrollHeight,1), block.clientWidth / Math.max(inner.scrollWidth,1));
      inner.style.transform = `scale(${ratio})`;
    });
    const footer = body.parentElement.querySelector('.slide-footer');
    const availableHeight = Math.max(100, footer.offsetTop - body.offsetTop - 14);
    const ratio = Math.min(1, availableHeight / Math.max(body.scrollHeight, 1), body.clientWidth / Math.max(body.scrollWidth, 1));
    body.style.transformOrigin = 'top left';
    body.style.transform = `translateX(${(1-ratio)*body.clientWidth/2}px) scale(${ratio})`;
  });
}
Reveal.on('ready', fitSlideContents);
Reveal.on('slidechanged', fitSlideContents);
document.fonts.ready.then(fitSlideContents);
