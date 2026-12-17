/* Offline loader adapter for reveal.js 5.2.1 plugin/math/katex.js (MIT).
 * KaTeX and auto-render are already inline; never request a URL.
 * Rendering lifecycle and delimiters follow the official Reveal math plugin.
 */
const RevealOfflineKaTeX = {
  id: 'katex',
  init(deck) {
    const render = () => {
      renderMathInElement(deck.getSlidesElement(), {
        delimiters: [
          {left:'$$',right:'$$',display:true},
          {left:'$',right:'$',display:false},
          {left:'\\(',right:'\\)',display:false},
          {left:'\\[',right:'\\]',display:true}
        ],
        ignoredTags: ['script','noscript','style','textarea','pre','code'],
        throwOnError: true,
        strict: false,
        ...deck.getConfig().katex
      });
      deck.layout();
    };
    if (deck.isReady()) render();
    else deck.on('ready', render);
  }
};
