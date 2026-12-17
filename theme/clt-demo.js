/* Adapted from the supplied clt_web_demo.html. No external chart/runtime assets. */
(() => {
  const normalPdf = z => Math.exp(-z*z/2)/Math.sqrt(2*Math.PI);
  const format = (x, digits=3) => Number(x.toFixed(digits)).toLocaleString('en-US', {maximumFractionDigits:digits});
  const pause = () => new Promise(resolve => setTimeout(resolve, 0));

  document.querySelectorAll('[data-clt-demo]').forEach(widget => {
    const nInput = widget.querySelector('[data-clt-n]');
    const mInput = widget.querySelector('[data-clt-m]');
    const nSlider = widget.querySelector('[data-clt-n-slider]');
    const mSlider = widget.querySelector('[data-clt-m-slider]');
    const presets = [...widget.querySelectorAll('[data-clt-preset]')];
    const modeButtons = [...widget.querySelectorAll('[data-clt-mode]')];
    const runButton = widget.querySelector('[data-clt-run]');
    const status = widget.querySelector('[data-clt-status]');
    const progress = widget.querySelector('progress');
    const svg = widget.querySelector('svg');
    const theory = widget.querySelector('[data-clt-theory]');
    const sample = widget.querySelector('[data-clt-sample]');
    let generation = 0, running = false, result = null, mode = 'sum';

    function syncControls(source) {
      const n = Number(nInput.value), m = Number(mInput.value);
      if (n > 0 && source!==nSlider) nSlider.value = Math.round(Math.log10(n)*100);
      if (m > 0 && source!==mSlider) mSlider.value = m;
      nSlider.setAttribute('aria-valuetext',`${format(n,0)} 个骰子`);
      mSlider.setAttribute('aria-valuetext',`${format(m,0)} 次试验`);
      presets.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.cltPreset) === n)));
    }

    function setRunning(value) {
      running = value;
      widget.setAttribute('aria-busy', String(value));
      runButton.textContent = value ? '停止模拟' : '重新模拟';
    }

    function stop() {
      generation++;
      setRunning(false);
      status.textContent = result ? '已停止模拟，图中保留上次结果。' : '已停止模拟。';
    }

    function render() {
      if (!result) return;
      const {n,m,frequencies,mean,variance,min,max} = result;
      const mu = 3.5*n, sigma = Math.sqrt(35*n/12);
      // Integer-aligned bins cover every sampled result. Density * bin width sums to 1.
      const low = n <= 10 ? n : Math.max(n, Math.min(min, Math.floor(mu-4*sigma)));
      const high = n <= 10 ? 6*n : Math.min(6*n, Math.max(max, Math.ceil(mu+4*sigma)));
      const binWidth = n <= 10 ? 1 : Math.max(1, Math.ceil((high-low+1)/48));
      const count = Math.ceil((high-low+1)/binWidth);
      const counts = Array(count).fill(0);
      for (let sum=min; sum<=max; sum++) counts[Math.floor((sum-low)/binWidth)] += frequencies[sum];
      const standardized = mode === 'standard';
      const transform = x => standardized ? (x-mu)/sigma : x;
      const densityScale = standardized ? sigma : 1;
      const densities = counts.map(value => value/(m*binWidth)*densityScale);
      const left = low-.5, right = left+count*binWidth;
      const xmin = transform(left), xmax = transform(right);
      const pdf = x => standardized ? normalPdf(x) : normalPdf((x-mu)/sigma)/sigma;
      const peak = standardized ? normalPdf(0) : normalPdf(0)/sigma;
      const ymax = Math.max(peak, ...densities)*1.15;
      const W=850,H=300,L=78,R=42,T=35,B=246;
      const px = x => L+(x-xmin)/(xmax-xmin)*(W-L-R);
      const py = y => B-y/ymax*(B-T);
      const xTicks = n===1 && !standardized ? [1,2,3,4,5,6] : Array.from({length:7},(_,i)=>xmin+(xmax-xmin)*i/6);
      const tickDigits = standardized ? 1 : (n<=10 ? 1 : 0);
      const parts = [
        `<title>${n} 个骰子，独立重复 ${m} 次的${standardized?'标准化总点数':'总点数'}分布</title>`,
        '<desc>青绿色直方图来自独立重复模拟，面积为 1。赭色曲线使用骰子模型的理论均值和方差，不用模拟样本拟合。</desc>',
        `<text class="clt-demo-caption" x="${L}" y="20">概率密度</text>`,
        `<text class="clt-demo-caption" x="${W-R}" y="20" text-anchor="end">当前图：n = ${format(n,0)}，m = ${format(m,0)}</text>`
      ];
      for(let i=0;i<=4;i++) {
        const y=ymax*i/4;
        parts.push(`<path class="clt-demo-grid" d="M${L} ${py(y)}H${W-R}"/><text x="${L-9}" y="${py(y)+6}" text-anchor="end">${format(y,ymax<.01?4:3)}</text>`);
      }
      counts.forEach((value,i) => {
        const a=transform(left+i*binWidth), b=transform(left+(i+1)*binWidth);
        const density=densities[i];
        parts.push(`<rect class="clt-demo-bar" data-count="${value}" data-density="${density}" data-width="${b-a}" x="${px(a)}" y="${py(density)}" width="${px(b)-px(a)}" height="${B-py(density)}"><title>总点数 ${low+i*binWidth}–${low+(i+1)*binWidth-1}；${value} / ${m} 次；密度 ${format(density,5)}</title></rect>`);
      });
      const points = Array.from({length:361},(_,i)=>{
        const x=xmin+(xmax-xmin)*i/360;
        return `${i?'L':'M'}${px(x).toFixed(2)} ${py(pdf(x)).toFixed(2)}`;
      });
      parts.push(`<path class="clt-demo-normal" d="${points.join(' ')}"/><path class="clt-demo-axis" d="M${L} ${T}V${B}H${W-R}"/>`);
      xTicks.forEach(x => parts.push(`<path class="clt-demo-axis" d="M${px(x)} ${B}v5"/><text x="${px(x)}" y="${B+25}" text-anchor="middle">${format(x,tickDigits)}</text>`));
      parts.push(`<text x="${(L+W-R)/2}" y="${H-8}" text-anchor="middle">${standardized?'标准化 Z = (Sₙ − 3.5n) / √(35n/12)':'总点数 Sₙ'}</text>`);
      svg.innerHTML = parts.join('');
      svg.setAttribute('aria-label',`${n} 个骰子，重复 ${m} 次；${standardized?'标准化':'总点数'}经验密度与理论正态密度比较。`);
      theory.innerHTML = `理论：μ = <b>${format(standardized?0:mu)}</b>，σ = <b>${format(standardized?1:sigma)}</b>`;
      sample.innerHTML = `本轮：均值 <b>${format(standardized?(mean-mu)/sigma:mean)}</b>，标准差 <b>${format(Math.sqrt(variance)/(standardized?sigma:1))}</b>`;
      Object.assign(widget.dataset, {n:String(n), m:String(m), mean:String(mean), variance:String(variance), mode, area:String(densities.reduce((total,h)=>total+h*binWidth/densityScale,0))});
      modeButtons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.cltMode===mode)));
    }

    async function run() {
      if (!nInput.reportValidity() || !mInput.reportValidity()) return;
      const n=Number(nInput.value), m=Number(mInput.value);
      if (!Number.isInteger(n) || !Number.isInteger(m) || n<1 || n>10000 || m<500 || m>50000) return;
      const token=++generation;
      syncControls(); setRunning(true); progress.value=0;
      status.textContent=`每次 ${format(n,0)} 个骰子，正在重复 ${format(m,0)} 次试验…`;
      const frequencies = new Uint32Array(6*n+1);
      let completed=0, mean=0, sumSquares=0, min=6*n, max=n;
      try {
        while(completed<m) {
          const deadline=performance.now()+10;
          do {
            let sum=0;
            for(let die=0;die<n;die++) sum+=1+Math.floor(Math.random()*6);
            frequencies[sum]++;
            completed++;
            const delta=sum-mean;
            mean+=delta/completed;
            sumSquares+=delta*(sum-mean);
            if(sum<min)min=sum;
            if(sum>max)max=sum;
          } while(completed<m && (completed%64!==0 || performance.now()<deadline));
          if(token!==generation)return;
          progress.value=completed/m;
          if(completed<m)await pause();
          if(token!==generation)return;
        }
        result={n,m,frequencies,mean,variance:sumSquares/m,min,max};
        render(); setRunning(false);
        status.textContent=`已记录 ${format(m,0)} 个总点数。可固定一个参数，比较另一个。`;
        widget.dataset.run=String(Number(widget.dataset.run||0)+1);
      } catch(error) {
        if(token!==generation)return;
        setRunning(false);
        status.textContent='本次模拟未完成，请重新模拟。';
        console.error(error);
      }
    }

    function edit(event) {
      if(running)stop();
      syncControls(event?.target);
      status.textContent='参数已更改，松开滑块或点击重新模拟。';
    }
    nInput.addEventListener('input', edit);
    mInput.addEventListener('input', edit);
    nInput.addEventListener('change', run);
    mInput.addEventListener('change', run);
    nSlider.addEventListener('input',event=>{nInput.value=Math.round(10**(Number(nSlider.value)/100));edit(event);});
    mSlider.addEventListener('input',event=>{mInput.value=mSlider.value;edit(event);});
    nSlider.addEventListener('change',run);
    mSlider.addEventListener('change',run);
    // Pointer movement uses a logarithmic scale; arrows adjust the actual dice count.
    nSlider.addEventListener('keydown',event=>{
      const delta={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[event.key];
      if(!delta)return;
      event.preventDefault();
      nInput.value=Math.max(1,Math.min(10000,Number(nInput.value)+delta));
      run();
    });
    presets.forEach(button=>button.addEventListener('click',()=>{nInput.value=button.dataset.cltPreset;run();}));
    modeButtons.forEach(button=>button.addEventListener('click',()=>{mode=button.dataset.cltMode;render();}));
    runButton.addEventListener('click',()=>running?stop():run());
    // Interacting with controls must not turn the Reveal slide.
    ['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','click','dblclick'].forEach(type=>widget.addEventListener(type,event=>event.stopPropagation()));
    widget.addEventListener('keydown',event=>{
      if(event.key.startsWith('Arrow') || [' ','Enter','Home','End','PageUp','PageDown'].includes(event.key))event.stopPropagation();
    });
    if(window.Reveal)Reveal.on('slidechanged',event=>{if(event.previousSlide?.contains(widget) && running)stop();});
    syncControls(); run();
  });
})();
