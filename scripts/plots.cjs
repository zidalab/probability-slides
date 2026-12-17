// Build-time scientific plots. Markdown contains parameters; output is inline SVG.
// No browser plotting dependency, canvas, network request or raster screenshot.
const COLORS = ['#007a78','#b45632','#526aab','#92613c'];
const esc = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function finite(value,name) { if (!Number.isFinite(value)) throw new Error(`plot: ${name} must be finite`); return value; }
function positive(value,name) { finite(value,name); if(value<=0) throw new Error(`plot: ${name} must be positive`); return value; }
function poisson(k,lambda) { let probability=Math.exp(-lambda); for(let i=1;i<=k;i++) probability*=lambda/i; return probability; }
function binomial(k,n,p) {
  if(k<0||k>n) return 0;
  if(p===0) return k===0?1:0;
  if(p===1) return k===n?1:0;
  let log= k*Math.log(p)+(n-k)*Math.log1p(-p);
  for(let i=1;i<=k;i++) log+=Math.log(n-i+1)-Math.log(i);
  return Math.exp(log);
}
function normal(x,mu,sigma) { return Math.exp(-.5*((x-mu)/sigma)**2)/(sigma*Math.sqrt(2*Math.PI)); }
// Abramowitz–Stegun erf approximation (maximum absolute error < 1.5e-7).
function cdf(x,mu,sigma) {
  const z=(x-mu)/(sigma*Math.sqrt(2)), t=1/(1+.3275911*Math.abs(z));
  const erf=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-z*z);
  return .5*(1+Math.sign(z)*erf);
}
function chart(series,domain,title,{discrete=false,markers=false,shade=null,compact=false,maxY=null,symbolic=false,labelSize=24,xLabel=discrete?'k':'x',xSteps=8,peak=null}={}) {
  const W=1000,H=440,L=symbolic?170:Math.max(85,Math.ceil(labelSize*3.5)),R=30,T=57,B=labelSize>24?88:62;
  const [xmin,xmax]=domain, values=series.flatMap(s=>s.points.map(p=>p[1]));
  const ymax=maxY || Math.max(...values)*1.15 || 1;
  const px=x=>L+(x-xmin)/(xmax-xmin)*(W-L-R),py=y=>H-B-y/ymax*(H-T-B);
  const line=(x1,y1,x2,y2,color='#dbe5e8',extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" ${extra}/>`;
  let svg=`<svg class="course-plot${compact?' compact':''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(title)}" xmlns="http://www.w3.org/2000/svg"><title>${esc(title)}</title><rect width="1000" height="440" fill="#fff"/><g font-family="LectureSans,Microsoft YaHei,sans-serif" font-size="${labelSize}" fill="#152d3b"><text x="${L}" y="${Math.max(30,labelSize+6)}" font-weight="600">${esc(title)}</text>`;
  for(let i=0;i<=4;i++) {
    const y=ymax*i/4,yp=py(y);
    const label=peak?Number(y.toPrecision(3)):symbolic==='normal'?(i===0?'0':''):symbolic?(i===0?'0':Math.abs(y-1)<1e-8?(symbolic==='cdf'?'1':'1/(b−a)'):''):y.toFixed(ymax<.1?3:2);
    svg+=line(L,yp,W-R,yp)+`<text x="${L-12}" y="${yp+8}" text-anchor="end">${label}</text>`;
  }
  const step=discrete?Math.max(1,Math.ceil((xmax-xmin)/xSteps)):(xmax-xmin)/xSteps;
  for(let i=0;i<=xSteps;i++) {
    const x=(discrete?Math.ceil(xmin):xmin)+i*step; if(x>xmax) break;
    const label=symbolic==='normal'?(Math.abs(x)<1e-8?'μ':''):symbolic?(Math.abs(x)<1e-8?'a':Math.abs(x-1)<1e-8?'b':''):Number(x.toFixed(2));
    svg+=`<text x="${px(x)}" y="${H-B+(labelSize>24?Math.ceil(labelSize*1.5)+12:31)}" text-anchor="middle">${label}</text>`;
  }
  svg+=line(L,H-B,W-R,H-B,'#647781')+line(L,T,L,H-B,'#647781');
  series.forEach((s,i)=>{
    const color=COLORS[i%COLORS.length];
    if(shade&&i===0) {
      const intervals=Array.isArray(shade[0])?shade:[shade];
      for(const interval of intervals) {
        const area=s.points.filter(([x])=>x>=interval[0]&&x<=interval[1]);
        if(area.length) svg+=`<path d="M${px(area[0][0])},${py(0)} ${area.map(([x,y])=>`L${px(x)},${py(y)}`).join(' ')} L${px(area.at(-1)[0])},${py(0)} Z" fill="${color}" opacity=".18"/>`;
      }
    }
    if(discrete&&series.length===1) s.points.forEach(([x,y])=>{svg+=line(px(x),py(0),px(x),py(y),color,'stroke-width="6"')});
    else svg+=`<path d="${s.points.map(([x,y],j)=>`${j?'L':'M'}${px(x).toFixed(2)},${py(y).toFixed(2)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="3.5"/>`;
    if(s.label) svg+=`<text x="${W-R-10}" y="${T+25+i*Math.max(30,Math.ceil(labelSize*1.5)+4)}" text-anchor="end" fill="${color}">${esc(s.label)}</text>`;
    if(s.highlight) {
      const {x,y,label}=s.highlight;
      svg+=`<circle cx="${px(x)}" cy="${py(y)}" r="6" fill="${color}"/>`;
      svg+=`<text x="${px(x)-12}" y="${py(y)-10}" text-anchor="end" fill="${color}" font-weight="600">${esc(label)}</text>`;
    }
  });
  if(markers) for(const x of markers==='mean'?[0]:[-1,0,1]) svg+=line(px(x),py(0),px(x),py(normal(x,0,1)),'#b45632','stroke-dasharray="6 6"');
  if(peak) {
    const x=px(peak.x),y=py(peak.y),color=COLORS[1];
    svg+=line(x,y,x,py(0),color,'stroke-width="2.5" stroke-dasharray="8 6"');
    svg+=`<circle cx="${x}" cy="${y}" r="7" fill="${color}"/>`;
    svg+=`<text x="${Math.max(L+145,Math.min(W-R-145,x))}" y="${y-19}" fill="${color}" font-weight="600" text-anchor="middle">${esc(peak.label)}</text>`;
  }
  const axisEnd=peak||labelSize>24;
  return svg+`<text x="${axisEnd?995:980}" y="${axisEnd?H-B-18:423}" text-anchor="end">${esc(xLabel)}</text></g></svg>`;
}
function bernoulliCurve(sample) {
  if(!Array.isArray(sample)||!sample.length||sample.some(x=>x!==0&&x!==1))
    throw new Error('plot: bernoulli-likelihood requires a nonempty sample of zeros and ones');
  const n=sample.length,k=sample.reduce((sum,x)=>sum+x,0);
  const likelihood=p=>p**k*(1-p)**(n-k);
  const x=k/n,y=likelihood(x);
  if(!y) throw new Error('plot: likelihood too small to represent');
  const points=Array.from({length:401},(_,i)=>[i/400,likelihood(i/400)]);
  if(!Number.isInteger(400*x)) points.splice(Math.ceil(400*x),0,[x,y]);
  return {n,x,y,points,likelihood};
}
function bernoulliLikelihoodPlot({sample}) {
  const {x,y,points}=bernoulliCurve(sample);
  const factor=y<.001?1e6:1;
  const scale=10**Math.floor(Math.log10(y*factor));
  const maxY=Math.ceil(1.15*y*factor/scale)*scale;
  const label=`L(${Number(x.toPrecision(4))}) `+(factor===1?`= ${Number(y.toPrecision(5))}`:`≈ ${Number((y*factor).toPrecision(5))} × 10⁻⁶`);
  const scaled=points.map(([p,value])=>[p,value*factor]);
  return chart([{points:scaled}], [0,1],factor===1?'L(p)':'10⁶ L(p)',{
    xLabel:'p',xSteps:10,maxY,peak:{x,y:y*factor,label}
  });
}
function relativeLikelihoodPlot({samples,compareAt}) {
  if(!Array.isArray(samples)||samples.length!==2)
    throw new Error('plot: expected two Bernoulli samples');
  const curves=samples.map(bernoulliCurve);
  const x=curves[0].x;
  if(curves[1].x!==x) throw new Error('plot: comparison requires the same proportion of ones');
  if(!Number.isFinite(compareAt)||compareAt<0||compareAt>1)
    throw new Error('plot: compareAt must be a probability');
  const series=curves.map(({n,y,points,likelihood})=>{
    const ratio=likelihood(compareAt)/y;
    return {
      label:`n = ${n}`,points:points.map(([p,value])=>[p,value/y]),
      highlight:{x:compareAt,y:ratio,label:`${(100*ratio).toFixed(1)}%`}
    };
  });
  return chart(series,[0,1],'相对似然 Rₙ(p)',{
    xLabel:'p',xSteps:10,maxY:1,peak:{x,y:1,label:`p = ${Number(x.toPrecision(4))}`}
  });
}
// Exact sum distribution for independent fair six-sided dice.
function diceSumProbabilities(n) {
  if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('plot: dice-sum n must be an integer from 1 to 100');
  let probabilities = [1];
  for (let roll=0; roll<n; roll++) {
    const next = Array(probabilities.length+6).fill(0);
    for (let k=0; k<probabilities.length; k++) {
      for (let face=1; face<=6; face++) next[k+face] += probabilities[k]/6;
    }
    probabilities = next;
  }
  return probabilities;
}

// Posterior for the original machine-quality example. Log odds avoid underflow.
function bayesPosterior(n,prior,good,bad) {
  for(const [key,value] of Object.entries({prior,good,bad})) {
    if(!Number.isFinite(value)||value<=0||value>=1) throw new Error(`plot: ${key} must be between 0 and 1`);
  }
  if(!Number.isInteger(n)||n<0||n>1000) throw new Error('plot: posterior n must be an integer from 0 to 1000');
  return 1/(1+Math.exp(Math.log1p(-prior)-Math.log(prior)+n*(Math.log(bad)-Math.log(good))));
}
function posteriorPlot(config) {
  const {prior,good,bad,n}=config;
  bayesPosterior(n,prior,good,bad);
  if(n<1) throw new Error('plot: posterior n must be positive');
  const W=1000,H=500,L=130,R=40,T=105,B=110;
  const ymin=Math.floor(Math.min(prior,bayesPosterior(n,prior,good,bad))*100)/100-.002;
  const ymax=Math.ceil(Math.max(prior,bayesPosterior(n,prior,good,bad))*100)/100+.002;
  const px=x=>L+x/n*(W-L-R),py=y=>H-B-(y-ymin)/(ymax-ymin)*(H-T-B);
  const line=(x1,y1,x2,y2,color='#dbe5e8',extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" ${extra}/>`;
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" class="course-plot" viewBox="0 0 ${W} ${H}" role="img" aria-label="Posterior Probability as a Function of n"><title>Posterior Probability as a Function of n</title><rect width="1000" height="500" fill="white"/><g font-family="LectureSans,Microsoft YaHei,sans-serif" font-size="30" fill="#152d3b"><text x="${L}" y="35" font-weight="600">Posterior Probability as a Function of n</text><text x="${L}" y="77" font-size="28">Posterior Probability P(B | n good items)</text>`;
  const tickStep=Math.max(.01,Math.ceil((ymax-ymin)/.06)*.01);
  for(let y=Math.ceil(ymin*100)/100;y<ymax;y+=tickStep) {svg+=line(L,py(y),W-R,py(y))+`<text x="${L-15}" y="${py(y)+10}" text-anchor="end">${y.toFixed(2)}</text>`;
  }
  for(let i=0;i<=6;i++) {
    const x=n*i/6;svg+=`<text x="${px(x)}" y="${H-B+38}" text-anchor="middle">${Number(x.toFixed(1))}</text>`;
  }
  const points=Array.from({length:n+1},(_,i)=>[px(i),py(bayesPosterior(i,prior,good,bad))]);
  svg+=line(L,H-B,W-R,H-B,'#647781')+line(L,T,L,H-B,'#647781')+`<path d="${points.map(([x,y],i)=>`${i?'L':'M'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}" fill="none" stroke="#007a78" stroke-width="4"/>${points.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#007a78"/>`).join('')}<text x="${(L+W-R)/2}" y="${H-10}" text-anchor="middle">n (number of consecutive good items)</text></g></svg>`;
  return svg;
}
// Exact finite discrete CDF: each horizontal segment includes its left endpoint.
// Open and filled circles distinguish the left limit from the actual function value.
function discreteCdfPlot(config) {
  const {values,probabilities,x:domain}=config;
  if(!Array.isArray(values)||!values.length||!Array.isArray(probabilities)||probabilities.length!==values.length) {
    throw new Error('plot: discrete-cdf values and probabilities must be nonempty arrays of equal length');
  }
  values.forEach((value,i)=>{
    finite(value,'discrete-cdf value');
    if(i>0&&value<=values[i-1]) throw new Error('plot: discrete-cdf values must be strictly increasing');
  });
  probabilities.forEach(probability=>{
    finite(probability,'discrete-cdf probability');
    if(probability<0||probability>1) throw new Error('plot: discrete-cdf probabilities must be between 0 and 1');
  });
  const sum=probabilities.reduce((total,probability)=>total+probability,0);
  if(Math.abs(sum-1)>1e-10) throw new Error('plot: discrete-cdf probabilities must sum to 1');
  if(!Array.isArray(domain)||domain.length!==2||domain.some(value=>!Number.isFinite(value))||domain[0]>=values[0]||domain[1]<=values.at(-1)) {
    throw new Error('plot: discrete-cdf x must extend below and above all values to show both end plateaus');
  }

  const W=720,H=330,L=78,R=28,T=45,B=90;
  const px=value=>L+(value-domain[0])/(domain[1]-domain[0])*(W-L-R);
  const py=value=>H-B-value*(H-T-B);
  const line=(x1,y1,x2,y2,color,width=1)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}"/>`;
  const circle=(x,y,filled)=>`<circle cx="${px(x)}" cy="${py(y)}" r="8" fill="${filled?COLORS[0]:'#fff'}" stroke="${COLORS[0]}" stroke-width="3"/>`;
  let svg=`<svg class="course-plot discrete-cdf" viewBox="0 0 ${W} ${H}" role="img" aria-label="离散分布函数：空心点不包含，实心点取函数值" xmlns="http://www.w3.org/2000/svg"><title>离散分布函数：右连续的阶梯与端点</title><rect width="${W}" height="${H}" fill="#fff"/><g font-family="LectureSans,Microsoft YaHei,sans-serif" font-size="34" fill="#152d3b"><text x="${L}" y="31" font-weight="600">F(x)</text>`;
  for(const y of [0,.5,1]) {
    svg+=line(L,py(y),W-R,py(y),'#dbe5e8');
    svg+=`<text x="${L-14}" y="${py(y)+11}" text-anchor="end">${y}</text>`;
  }
  svg+=line(L,T,L,H-B,'#647781')+line(L,H-B,W-R,H-B,'#647781');
  for(const value of [domain[0],...values,domain[1]]) {
    svg+=line(px(value),H-B,px(value),H-B+6,'#647781');
    svg+=`<text x="${px(value)}" y="${H-B+40}" text-anchor="middle">${esc(value)}</text>`;
  }

  let cumulative=0,previous=domain[0];
  const endpoints=[];
  values.forEach((value,i)=>{
    svg+=line(px(previous),py(cumulative),px(value),py(cumulative),COLORS[0],5);
    const leftLimit=cumulative;
    cumulative+=probabilities[i];
    // Make the final plateau exactly 1 despite floating-point summation.
    if(i===values.length-1) cumulative=1;
    if(probabilities[i]>0) endpoints.push(circle(value,leftLimit,false));
    endpoints.push(circle(value,cumulative,true));
    previous=value;
  });
  svg+=line(px(previous),py(1),px(domain[1]),py(1),COLORS[0],5);
  svg+=endpoints.join('');
  svg+=`<text x="${W-8}" y="${H-B-14}" text-anchor="end">x</text>`;
  svg+=`<circle cx="114" cy="310" r="8" fill="#fff" stroke="${COLORS[0]}" stroke-width="3"/><text x="137" y="320" font-size="29">不含该点</text>`;
  svg+=`<circle cx="399" cy="310" r="8" fill="${COLORS[0]}" stroke="${COLORS[0]}" stroke-width="3"/><text x="422" y="320" font-size="29">取该点值</text></g></svg>`;
  return svg;
}

function renderPlot(config) {
  if(!config||typeof config.kind!=='string') throw new Error('plot: kind is required');
  if(config.kind==='bernoulli-likelihood') return bernoulliLikelihoodPlot(config);
  if(config.kind==='bernoulli-relative-likelihood') return relativeLikelihoodPlot(config);
  if(config.kind === "bayes-posterior") return posteriorPlot(config);
  if(config.kind === 'discrete-cdf') return discreteCdfPlot(config);
  if(config.labelSize!==undefined && (!Number.isInteger(config.labelSize) || config.labelSize<12 || config.labelSize>48)) throw new Error('plot: labelSize must be an integer from 12 to 48');
  const sampling=require("./sampling-plots.cjs").renderSamplingPlot(config,chart);
  if(sampling!==null) return sampling;
  let domain=config.x||[-4,4];
  if(config.kind==='dice-sum') {
    const probabilities = diceSumProbabilities(config.n);
    const mu=3.5*config.n, sigma=Math.sqrt(35*config.n/12);
    const lo=Math.max(config.n, Math.floor(mu-4*sigma));
    const hi=Math.min(6*config.n, Math.ceil(mu+4*sigma));
    const points=probabilities.map((p,k)=>[k,p]).filter(([k])=>k>=lo && k<=hi);
    return chart([{points,label:'P(Sₙ=k)'}],[lo-.5,hi+.5],`n = ${config.n} 个骰子：总点数分布`,{discrete:true,labelSize:36});
  }
  if(config.kind==='normal-symbolic') {
    const points=Array.from({length:401},(_,i)=>{const x=-4+i/50;return [x,normal(x,0,1)]});
    return chart([{points,label:'μ = E(X)'}],[-4,4],'正态概率密度 f(x)',{symbolic:'normal',markers:'mean'});
  }
  if(!Array.isArray(domain)||domain.length!==2||domain.some(x=>!Number.isFinite(x))||domain[0]>=domain[1]) throw new Error('plot: x must be [minimum, maximum]');
  const continuous=fn=>Array.from({length:401},(_,i)=>{const x=domain[0]+(domain[1]-domain[0])*i/400;return [x,fn(x)]});
  const discrete=fn=>Array.from({length:Math.floor(domain[1])-Math.ceil(domain[0])+1},(_,i)=>{const k=Math.ceil(domain[0])+i;return [k,fn(k)]});
  const getBinomial=()=>{if(!Number.isInteger(config.n)||config.n<1||config.p<0||config.p>1||!Number.isFinite(config.p)) throw new Error('plot: invalid binomial n/p');return {points:discrete(k=>binomial(k,config.n,config.p)),label:`n=${config.n}, p=${config.p}`};};
  if(config.kind==='disk-cdf') {
    const radius=positive(config.radius,'radius');
    const points=continuous(x=>x<0?0:x<radius?(x/radius)**2:1);
    return chart([{points,label:`半径 ${radius} m`}],domain,'圆靶距离的分布函数 F(x)',{maxY:1});
  }
  if(config.kind==='uniform') {
    const cumulative=config.cdf===true;
    const points=cumulative?[[-.5,0],[0,0],[1,1],[1.5,1]]:[[-.5,0],[0,0],[0,1],[1,1],[1,0],[1.5,0]];
    return chart([{points,label:cumulative?'U(a,b)：F(x)':'U(a,b)：f(x)'}],[-.5,1.5],cumulative?'均匀分布函数':'均匀分布的概率密度',{maxY:cumulative?1:2,symbolic:cumulative?'cdf':'density'});
  }
  if(config.kind==='exponential') {
    if(!Array.isArray(config.thetas)||!config.thetas.length) throw new Error('plot: thetas is required');
    const cumulative=config.cdf===true;
    const series=config.thetas.map(theta=>{
      positive(theta,'theta');
      return {points:continuous(x=>x<0?0:cumulative?1-Math.exp(-x/theta):Math.exp(-x/theta)/theta),label:`θ=${Math.abs(theta-1/3)<1e-12?'1/3':Number(theta.toFixed(3))}`};
    });
    return chart(series,domain,cumulative?'指数分布函数 F(x)':'指数分布的概率密度 f(x)',{maxY:cumulative?1:null});
  }
  if(config.kind==='binomial') return chart([getBinomial()],domain,'二项分布：P(X=k)',{discrete:true});
  if(config.kind==='poisson') {
    if(!Array.isArray(config.lambdas)||!config.lambdas.length) throw new Error('plot: lambdas is required');
    const charts=config.lambdas.map(lambda=>{positive(lambda,'lambda');const d=config.panels?[0,Math.max(15,Math.ceil(lambda+4*Math.sqrt(lambda)))]:domain; const points=Array.from({length:d[1]+1},(_,k)=>[k,poisson(k,lambda)]);return chart([{points,label:`λ=${lambda}`}],d,'泊松分布：P(X=k)',{discrete:true,compact:config.panels,labelSize:config.labelSize||24});});
    return `<div class="plot-grid">${charts.join('')}</div>`;
  }
  if(config.kind==='compare-poisson') {positive(config.lam,'lam');return chart([getBinomial(),{points:discrete(k=>poisson(k,config.lam)),label:`泊松 λ=${config.lam}`}],domain,'二项分布与泊松分布',{discrete:true});}
  if(config.kind==='normal'||config.kind==='normal-cdf') {
    if(!Array.isArray(config.series)||!config.series.length) throw new Error('plot: normal series is required');
    const series=config.series.map(([mu,sigma])=>{finite(mu,'mu');positive(sigma,'sigma');return {points:continuous(x=>(config.kind==='normal'?normal:cdf)(x,mu,sigma)),label:`μ=${mu}, σ=${sigma}`};});
    return chart(series,domain,config.kind==='normal'?'正态密度 f(x)':'正态分布函数 F(x)',{markers:config.markers,shade:config.shade,maxY:config.kind==='normal-cdf'?1:null,labelSize:config.labelSize||24});
  }
  if(config.kind==='compare-normal') {
    if(!Array.isArray(config.series)||!config.series.length) throw new Error('plot: comparison series is required');
    const charts=config.series.map(([n,p])=>{if(!Number.isInteger(n)||p<=0||p>=1) throw new Error('plot: invalid comparison n/p'); const mu=n*p,sigma=Math.sqrt(n*p*(1-p)),d=[Math.max(0,Math.floor(mu-4*sigma)),Math.ceil(mu+4*sigma)]; const ks=Array.from({length:d[1]-d[0]+1},(_,i)=>i+d[0]);return chart([{points:ks.map(k=>[k,binomial(k,n,p)]),label:'二项分布'},{points:ks.map(k=>[k,normal(k,mu,sigma)]),label:'正态近似'}],d,`n=${n}, p=${p}`,{discrete:true,compact:config.series.length>1,labelSize:config.labelSize||24});});
    return charts.length===1?charts[0]:'<div class="plot-grid three">'+charts.join('')+'</div>';
  }
  throw new Error(`plot: unknown kind ${config.kind}`);
}
module.exports={renderPlot,diceSumProbabilities,bayesPosterior};
