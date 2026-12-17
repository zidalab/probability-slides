const assert=require('node:assert/strict');
const {density,logGamma}=require('./sampling-plots.cjs');
const {renderPlot}=require('./plots.cjs');
function close(actual,expected,tolerance=1e-10){assert.ok(Math.abs(actual-expected)<tolerance,`${actual} != ${expected}`);}
function integral(fn,a,b,n=20000){const h=(b-a)/n;let sum=fn(a)+fn(b);for(let i=1;i<n;i++)sum+=(i%2?4:2)*fn(a+i*h);return sum*h/3;}
close(logGamma(1),0);close(logGamma(5),Math.log(24));close(logGamma(.5),Math.log(Math.sqrt(Math.PI)));
close(density('chi-square',2,2),Math.exp(-1)/2);
close(density('student-t',0,1),1/Math.PI);
close(density('f-distribution',1,2,2),.25);
close(density('student-t',2.1,9),density('student-t',-2.1,9));
close(integral(x=>density('student-t',x,9),-50,50),1,1e-8);
close(integral(x=>density('chi-square',x,4),0,100),1,1e-8);
close(integral(x=>density('f-distribution',x,10,40),0,20),1,1e-8);
for(const bad of [
 {kind:'histogram',boundaries:[0,1,1],counts:[1,2]},
 {kind:'histogram',boundaries:[0,1],counts:[0]},
 {kind:'boxplot',series:[{five:[1,3,2,4,5]}]},
 {kind:'empirical-cdf',data:[1,2],x:[1,2]},
 {kind:'chi-square',series:[-1]},
 {kind:'student-t',series:[0]},
 {kind:'f-distribution',series:[[3,NaN]]},
 {kind:'chi-square',series:[4],x:[0,10],quantiles:[11]}
])assert.throws(()=>renderPlot(bad),/plot:/);
console.log('Sampling plots: density values, symmetry, normalization and malformed input checks passed.');
