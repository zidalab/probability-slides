// Statistical plots rendered during the build. Data and parameters stay in Markdown.
const escape = value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors=['#007a78','#b45632','#526aab','#92613c','#567f8a'];
function values(list,name) {
  if(!Array.isArray(list)||!list.length||list.some(x=>!Number.isFinite(x))) throw new Error(`plot: invalid ${name}`);
  return list;
}
// Lanczos approximation for positive arguments, evaluated in log space.
function logGamma(z) {
  const p=[676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];
  if(z<.5) return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z);
  z-=1;let a=.99999999999980993;p.forEach((v,i)=>a+=v/(z+i+1));const t=z+7.5;
  return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(a);
}
function density(kind,x,a,b) {
  if(kind==='student-t') return Math.exp(logGamma((a+1)/2)-logGamma(a/2)-.5*Math.log(Math.PI*a)-(a+1)/2*Math.log1p(x*x/a));
  if(x<=0) return 0;
  if(kind==='chi-square') return Math.exp((a/2-1)*Math.log(x)-x/2-a/2*Math.log(2)-logGamma(a/2));
  return Math.exp(logGamma((a+b)/2)-logGamma(a/2)-logGamma(b/2)+a/2*Math.log(a/b)+(a/2-1)*Math.log(x)-(a+b)/2*Math.log1p(a*x/b));
}
function frame(title,height=440) {
 return `<svg class="course-plot" viewBox="0 0 1000 ${height}" role="img" aria-label="${escape(title)}" xmlns="http://www.w3.org/2000/svg"><title>${escape(title)}</title><rect width="1000" height="${height}" fill="white"/><g font-family="LectureSans,Microsoft YaHei,sans-serif" font-size="28" fill="#152d3b"><text x="110" y="38" font-weight="600">${escape(title)}</text>`;
}
function histogram(c) {
 const boundaries=values(c.boundaries,'boundaries'),counts=values(c.counts,'counts');
 if(boundaries.length!==counts.length+1||counts.some(v=>!Number.isInteger(v)||v<0)||boundaries.some((v,i)=>i&&v<=boundaries[i-1])) throw new Error('plot: invalid histogram bins');
 const n=counts.reduce((a,b)=>a+b,0);if(!n) throw new Error('plot: empty histogram');
 const heights=counts.map((v,i)=>v/n/(boundaries[i+1]-boundaries[i]));const max=Math.max(...heights)*1.18;
 const px=x=>110+(x-boundaries[0])/(boundaries.at(-1)-boundaries[0])*850,py=y=>350-y/max*270;
 let s=frame(c.title||'频率直方图');
 for(let i=0;i<=4;i++){const y=i*max/4;s+=`<line x1="110" y1="${py(y)}" x2="960" y2="${py(y)}" stroke="#dbe5e8"/><text x="95" y="${py(y)+8}" text-anchor="end">${y.toFixed(3)}</text>`;}
 heights.forEach((v,i)=>s+=`<rect x="${px(boundaries[i])}" y="${py(v)}" width="${px(boundaries[i+1])-px(boundaries[i])}" height="${350-py(v)}" fill="#e0efec" stroke="#007a78" stroke-width="2"><title>组限 ${boundaries[i]}–${boundaries[i+1]}；频数 ${counts[i]}；密度 ${v}</title></rect>`);
 boundaries.forEach(x=>s+=`<text x="${px(x)}" y="405" text-anchor="middle">${x}</text>`);
 return s+'</g></svg>';
}
function boxplot(c) {
 if(!Array.isArray(c.series)||!c.series.length||c.series.length>3) throw new Error('plot: boxplot series required');
 const all=c.series.flatMap(row=>{const v=values(row.five,'five-number summary');if(v.length!==5||v.some((x,i)=>i&&x<v[i-1])) throw new Error('plot: five numbers must be ordered');if(row.outliers)values(row.outliers,'outliers');return [...v,...(row.outliers||[])];});
 if(c.x&&(values(c.x,'boxplot range').length!==2))throw new Error('plot: invalid boxplot range');
 const lo=c.x?.[0]??Math.min(...all),hi=c.x?.[1]??Math.max(...all);if(!(hi>lo))throw new Error('plot: invalid boxplot range');
 const px=x=>170+(x-lo)/(hi-lo)*770;let s=frame(c.title||'箱线图',370);
 c.series.forEach((row,i)=>{const y=120+i*100,[min,q1,m,q3,max]=row.five,col=colors[i];
 s+=`<text x="20" y="${y+8}">${escape(row.label||'')}</text><line x1="${px(min)}" y1="${y}" x2="${px(max)}" y2="${y}" stroke="${col}" stroke-width="3"/><rect x="${px(q1)}" y="${y-25}" width="${px(q3)-px(q1)}" height="50" fill="#e0efec" stroke="${col}" stroke-width="3"/>`;
 [min,m,max].forEach(x=>s+=`<line x1="${px(x)}" y1="${y-25}" x2="${px(x)}" y2="${y+25}" stroke="${col}" stroke-width="3"/>`);
 (row.outliers||[]).forEach(x=>s+=`<text x="${px(x)}" y="${y+10}" text-anchor="middle" font-size="32">*</text>`);
 if(c.symbolic)['Min','Q₁','M','Q₃','Max'].forEach((label,j)=>s+=`<text x="${px(row.five[j])}" y="${y+75}" text-anchor="middle">${label}</text>`);
 });
 if(!c.symbolic)for(let i=0;i<=5;i++){const x=lo+(hi-lo)*i/5;s+=`<text x="${px(x)}" y="335" text-anchor="middle">${Number(x.toFixed(1))}</text>`;}
 return s+'</g></svg>';
}
function empirical(c,chart) {
 const data=values(c.data,'empirical sample').slice().sort((a,b)=>a-b),unique=[...new Set(data)],range=c.x||[data[0]-1,data.at(-1)+1];
 if(range.length!==2||range.some(x=>!Number.isFinite(x))||range[0]>=data[0]||range[1]<=data.at(-1)) throw new Error('plot: empirical range must surround sample');
 const points=[[range[0],0]];let previous=0;
 unique.forEach(x=>{const probability=data.filter(v=>v<=x).length/data.length;points.push([x,previous],[x,probability]);previous=probability;});points.push([range[1],1]);
 return chart([{points,label:'Fₙ(x)'}],range,'经验分布函数',{maxY:1.1,labelSize:36});
}
function renderSamplingPlot(c,chart) {
 if(c.kind==='histogram')return histogram(c);
 if(c.kind==='boxplot')return boxplot(c);
 if(c.kind==='empirical-cdf')return empirical(c,chart);
 if(!['chi-square','student-t','f-distribution'].includes(c.kind))return null;
 const range=c.x|| (c.kind==='student-t'?[-4,4]:[0,14]);values(range,'range');if(range.length!==2||range[0]>=range[1])throw new Error('plot: invalid sampling range');
 if(!Array.isArray(c.series)||!c.series.length)throw new Error('plot: sampling series required');
 if(c.maxY!==undefined&&(!Number.isFinite(c.maxY)||c.maxY<=0))throw new Error('plot: maxY must be positive');
 const series=c.series.map(parameters=>{
  if(c.kind==='f-distribution' ? (!Array.isArray(parameters)||parameters.length!==2) : typeof parameters!=='number')throw new Error('plot: invalid degrees-of-freedom series');
  const [a,b]=Array.isArray(parameters)?parameters:[parameters];if(!(Number.isFinite(a)&&a>0)||(c.kind==='f-distribution'&&!(Number.isFinite(b)&&b>0)))throw new Error('plot: degrees of freedom must be positive');
  const points=Array.from({length:501},(_,i)=>{const x=range[0]+(range[1]-range[0])*i/500;const y=density(c.kind,x===0&&c.kind!=='student-t'?.001:x,a,b);return [x,c.maxY?Math.min(c.maxY,y):y];});
  return {points,label:c.kind==='f-distribution'?`(n₁,n₂)=(${a},${b})`:`n=${a}`};
 });
 if(c.normal)series.push({points:Array.from({length:501},(_,i)=>{const x=range[0]+(range[1]-range[0])*i/500;return [x,Math.exp(-x*x/2)/Math.sqrt(2*Math.PI)];}),label:'n=∞：N(0,1)'});
 const title=c.title||({'chi-square':'χ² 分布的概率密度','student-t':'t 分布的概率密度','f-distribution':'F 分布的概率密度'}[c.kind]);
 let svg=chart(series,range,title,{maxY:c.maxY||null,shade:c.shade||null,labelSize:36});
 if(c.quantiles) {
  values(c.quantiles,'quantiles');if(c.quantiles.length!==c.series.length||c.quantiles.some(x=>x<range[0]||x>range[1]))throw new Error('plot: invalid quantile markers');
  const ymax=c.maxY||Math.max(...series.flatMap(s=>s.points.map(p=>p[1])))*1.15;
  const markers=c.quantiles.map((x,i)=>{const params=Array.isArray(c.series[i])?c.series[i]:[c.series[i]],y=density(c.kind,x,...params);const px=126+(x-range[0])/(range[1]-range[0])*844,py=352-y/ymax*295;return `<line x1="${px}" x2="${px}" y1="352" y2="${py}" stroke="${colors[i%colors.length]}" stroke-width="3"/>`;}).join('');
  svg=svg.replace('</g></svg>',markers+'</g></svg>');
 }
 return svg;
}
module.exports={renderSamplingPlot,density,logGamma};
