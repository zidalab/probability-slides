/* Offline CDF explorer for the 1, 2, 2 sampling example. */
(() => {
  document.querySelectorAll('[data-cdf-region]').forEach((widget, index) => {
    const svg = widget.querySelector('svg');
    const coordinate = widget.querySelector('[data-cdf-coordinate]');
    const value = widget.querySelector('[data-cdf-value]');
    const samples = [...widget.querySelectorAll('[data-cdf-sample]')];
    const toggle = widget.querySelector('[data-cdf-points]');
    const prefix = `cdf-region-${index}`;
    const bounds = {left:44, right:530, top:14, bottom:250, min:-0.5, max:3.5};
    const px = x => bounds.left + (x-bounds.min)/4*(bounds.right-bounds.left);
    const py = y => bounds.bottom - (y-bounds.min)/4*(bounds.bottom-bounds.top);
    const rect = (x1,y1,x2,y2,key) => `<rect data-region="${key}" x="${px(x1)}" y="${py(y2)}" width="${px(x2)-px(x1)}" height="${py(y1)-py(y2)}"/>`;
    const label = (x,y,text) => `<text class="cdf-region-label" x="${px(x)}" y="${py(y)}">${text}</text>`;
    let x = 1.5, y = 1.5;
    // These mutually exclusive cases use the right-continuous CDF convention.
    function evaluate(x,y) {
      if (x<1 || y<1) return ['outside','0'];
      if (x<2 && y<2) return ['center','0'];
      if (x<2) return ['upper','1/3'];
      if (y<2) return ['right','1/3'];
      return ['both','1'];
    }
    svg.innerHTML = `<defs><marker id="${prefix}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10Z" fill="#647781"/></marker></defs>
      <g class="cdf-region-areas">
        <path data-region="outside" d="M${px(-.5)} ${py(3.5)}H${px(1)}V${py(1)}H${px(3.5)}V${py(-.5)}H${px(-.5)}Z"/>
        ${rect(1,1,2,2,'center')}${rect(1,2,2,3.5,'upper')}${rect(2,1,3.5,2,'right')}${rect(2,2,3.5,3.5,'both')}
      </g>
      <g class="cdf-region-boundaries">${[1,2].map(n=>`<path d="M${px(n)} ${bounds.top}V${bounds.bottom} M${bounds.left} ${py(n)}H${bounds.right}"/>`).join('')}</g>
      <g class="cdf-region-axes" marker-end="url(#${prefix}-arrow)"><path d="M${bounds.left} ${py(0)}H545"/><path d="M${px(0)} ${bounds.bottom}V7"/></g>
      <g class="cdf-region-ticks">${[1,2,3].map(n=>`<path d="M${px(n)} ${py(0)-3}v6 M${px(0)-3} ${py(n)}h6"/><text x="${px(n)}" y="${py(0)+21}" text-anchor="middle">${n}</text><text x="${px(0)-12}" y="${py(n)+6}" text-anchor="end">${n}</text>`).join('')}<text x="${px(0)-17}" y="${py(0)+21}">O</text><text x="548" y="${py(0)+7}" font-style="italic">x</text><text x="${px(0)-20}" y="17" font-style="italic">y</text></g>
      <g class="cdf-region-labels">${label(.35,.55,'F = 0')}${label(1.5,1.75,'F = 0')}${label(1.5,2.85,'F = 1/3')}${label(2.8,1.75,'F = 1/3')}${label(2.8,2.85,'F = 1')}</g>
      <g class="cdf-region-probability" aria-label="三个概率点，每个概率为三分之一">${[[1,2],[2,1],[2,2]].map(([a,b])=>`<circle cx="${px(a)}" cy="${py(b)}" r="5"><title>P(X=${a}, Y=${b}) = 1/3</title></circle>`).join('')}</g>
      <g class="cdf-region-probe" pointer-events="none"><path/><circle r="6"/></g>`;
    const regions = [...svg.querySelectorAll('[data-region]')];
    const probe = svg.querySelector('.cdf-region-probe');
    function setProbe(nextX,nextY) {
      // Rounding removes inverse-transform noise at exact boundaries.
      x = Math.max(bounds.min,Math.min(bounds.max,Math.round(nextX*1e6)/1e6));
      y = Math.max(bounds.min,Math.min(bounds.max,Math.round(nextY*1e6)/1e6));
      const [key,result] = evaluate(x,y);
      widget.dataset.region = key;
      widget.dataset.value = result;
      regions.forEach(region=>region.classList.toggle('is-active',region.dataset.region===key));
      coordinate.textContent = `x = ${x.toFixed(2)}, y = ${y.toFixed(2)}`;
      value.textContent = `F(x, y) = ${result}`;
      svg.setAttribute('aria-label',`联合分布函数区域图：${coordinate.textContent}，${value.textContent}。使用方向键探测，Shift 加方向键精细调整。`);
      probe.querySelector('path').setAttribute('d',`M${px(0)} ${py(y)}H${px(x)}V${py(0)}`);
      probe.querySelector('circle').setAttribute('cx',px(x));
      probe.querySelector('circle').setAttribute('cy',py(y));
      samples.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.cdfSample.split(',').map(Number).every((n,i)=>Math.abs(n-[x,y][i])<1e-6))));
    }
    function pointAt(event) {
      const matrix = svg.getScreenCTM();
      if (!matrix) return;
      const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
      if (point.x<bounds.left || point.x>bounds.right || point.y<bounds.top || point.y>bounds.bottom) return;
      setProbe(bounds.min+(point.x-bounds.left)/(bounds.right-bounds.left)*4,
        bounds.min+(bounds.bottom-point.y)/(bounds.bottom-bounds.top)*4);
    }
    svg.addEventListener('pointermove',pointAt);
    svg.addEventListener('pointerdown',event=>{
      svg.focus({preventScroll:true});
      svg.setPointerCapture(event.pointerId);
      pointAt(event);
      event.preventDefault();
    });
    svg.addEventListener('keydown',event=>{
      const delta = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[event.key];
      if (!delta) return;
      event.preventDefault();event.stopPropagation();
      const step = event.shiftKey ? .01 : .1;
      setProbe(x+delta[0]*step,y+delta[1]*step);
    });
    samples.forEach(button=>button.addEventListener('click',()=>setProbe(...button.dataset.cdfSample.split(',').map(Number))));
    toggle.addEventListener('click',()=>{
      const show = toggle.getAttribute('aria-pressed')!=='true';
      toggle.setAttribute('aria-pressed',String(show));
      toggle.textContent = show?'隐藏概率点':'显示概率点';
      svg.querySelector('.cdf-region-probability').style.display = show?'':'none';
      widget.querySelector('.cdf-region-point-key').style.visibility = show?'':'hidden';
    });
    // Keep exploration gestures inside the widget; Reveal owns the rest of the slide.
    ['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','click','dblclick'].forEach(name=>widget.addEventListener(name,event=>event.stopPropagation()));
    widget.addEventListener('keydown',event=>{
      if (event.key==='Enter' || event.key===' ' || event.key.startsWith('Arrow')) event.stopPropagation();
    });
    setProbe(x,y);
  });
})();
