const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
function scaler(X){const s=X[0].map((_,i)=>{const c=X.map(r=>r[i]),min=Math.min(...c);return[min,Math.max(...c)-min||1]});return r=>r.map((v,i)=>(v-s[i][0])/s[i][1])}
function knn(X,y,q,k){const near=X.map((r,i)=>[dist(r,q),y[i]]).sort((a,b)=>a[0]-b[0]).slice(0,k),v={};near.forEach(([,l])=>v[l]=(v[l]||0)+1);return Object.keys(v).sort((a,b)=>v[b]-v[a])[0]}
// multiple linear regression, gradient descent on scaled features
function linreg(X,y){const s=scaler(X),Z=X.map(s),m=y.reduce((a,b)=>a+b)/y.length,sd=Math.max(...y.map(v=>Math.abs(v-m)))||1,t=y.map(v=>(v-m)/sd),w=Array(X[0].length+1).fill(0);
for(let e=0;e<3000;e++){const g=w.map(()=>0);Z.forEach((r,i)=>{const x=[1,...r],d=x.reduce((a,v,j)=>a+v*w[j],0)-t[i];x.forEach((v,j)=>g[j]+=d*v)});w.forEach((_,j)=>w[j]-=.1*g[j]/Z.length)}
return q=>m+sd*[1,...s(q)].reduce((a,v,j)=>a+v*w[j],0)}
function kmeans(X,k){let c=[X[0]];while(c.length<k)c.push(X.reduce((a,p)=>Math.min(...c.map(q=>dist(p,q)))>Math.min(...c.map(q=>dist(a,q)))?p:a));let g;
for(let n=0;n<50;n++){g=X.map(p=>c.reduce((b,q,i)=>dist(p,q)<dist(p,c[b])?i:b,0));c=c.map((q,i)=>{const m=X.filter((_,j)=>g[j]===i);return m.length?q.map((_,d)=>m.reduce((a,p)=>a+p[d],0)/m.length):q})}
// anomaly: far from own centroid (mean + 2 standard deviations)
const d=X.map((p,i)=>dist(p,c[g[i]])),mu=d.reduce((a,b)=>a+b)/d.length,sd=Math.sqrt(d.reduce((a,b)=>a+(b-mu)**2,0)/d.length);return{g,c,odd:d.map(v=>v>mu+2*sd)}}
const N=5,GOAL=24,WALLS=[6,7,12,17,19],MOVES=[[0,-1],[1,0],[0,1],[-1,0]];
function move(s,a){const x=s%N+MOVES[a][0],y=(s/N|0)+MOVES[a][1],t=y*N+x;return x<0||y<0||x>=N||y>=N||WALLS.includes(t)?s:t}
const best=r=>r.indexOf(Math.max(...r));
function qTrain(Q,episodes,eps,goal,step,bump){const q=Q?Q.map(r=>[...r]):Array.from({length:N*N},()=>[0,0,0,0]),log=[];
for(let e=0;e<episodes;e++){let s=0,total=0;for(let i=0;i<100&&s!==GOAL;i++){const a=Math.random()<eps?Math.random()*4|0:best(q[s]),t=move(s,a),r=t===GOAL?goal:t===s?bump:step;q[s][a]+=.5*(r+(t===GOAL?0:.9*Math.max(...q[t]))-q[s][a]);s=t;total+=r}log.push(total)}return{q,log}}
