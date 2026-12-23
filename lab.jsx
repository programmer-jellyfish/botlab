const SETS={Houses:'size,rooms,price\n50,1,110\n65,2,145\n80,2,170\n95,3,205\n110,3,230\n125,4,270\n140,4,295\n160,5,340',
Spam:'links,shouting_words,label\n0,0,ok\n1,0,ok\n5,4,spam\n7,3,spam\n0,1,ok\n6,6,spam\n1,1,ok\n4,5,spam',
Customers:'visits,spend\n2,20\n3,25\n2,30\n12,40\n14,35\n13,45\n5,200\n6,220\n4,210\n30,400'};
function Lab({mode='knn',win,setMood}){const[text,setText]=useSaved('botlab-data-'+mode,SETS[mode==='knn'?'Spam':mode==='linear'?'Houses':'Customers']),[algo,setAlgo]=useState(mode),[k,setK]=useState(3),[target,setT]=useState(''),[out,setOut]=useState(),[err,setErr]=useState('');
const{data:rows,meta}=useMemo(()=>Papa.parse(text.trim(),{header:true,skipEmptyLines:true}),[text]),cols=meta.fields||[],y=cols.includes(target)?target:cols.at(-1);
const edit=(next)=>{setText(Papa.unparse({fields:cols,data:next.map(r=>cols.map(c=>r[c]??''))}));setOut()};
const run=()=>{try{setErr('');setOut();const f=algo==='kmeans'?cols:cols.filter(c=>c!==y),X=rows.map(r=>f.map(c=>{const v=r[c]?.trim();if(!v||!isFinite(v))throw Error(`Column “${c}” needs a number in every row.`);return+v}));
if(!f.length||X.length<Math.max(4,k))throw Error('Add more rows or columns (at least 4 rows, and no fewer than k).');
const s=scaler(X),pts=(a,b)=>a.map((r,i)=>({x:r[0],y:b?b[i]:r[1]??0}));
if(algo==='kmeans'){const m=kmeans(X.map(s),k);setOut({msg:`Found ${k} groups. ${m.odd.filter(Boolean).length} unusual row(s): ${m.odd.flatMap((o,i)=>o?i+1:[]).join(', ')||'none'}.`,chart:{datasets:Array.from({length:k},(_,g)=>({label:'Group '+(g+1),pointRadius:6,data:pts(X.filter((_,i)=>m.g[i]===g))}))}});win('First discovered cluster')}
else{const test=X.map((_,i)=>i%4===3),Xa=X.filter((_,i)=>!test[i]),ya=rows.filter((_,i)=>!test[i]).map(r=>r[y]),idx=X.flatMap((_,i)=>test[i]?i:[]);let predict;
if(algo==='linear'){if(rows.some(r=>!r[y]?.trim()||!isFinite(r[y])))throw Error('Regression needs a numeric target.');predict=linreg(Xa,ya.map(Number))}else{const sc=scaler(Xa),Z=Xa.map(sc);predict=q=>knn(Z,ya,sc(q),Math.min(k,Z.length))}
const p=idx.map(i=>predict(X[i])),msg=algo==='linear'?`Average error on ${p.length} unseen rows: ${(p.reduce((a,v,j)=>a+Math.abs(v-rows[idx[j]][y]),0)/p.length).toFixed(2)}`:`Accuracy on ${p.length} unseen rows: ${Math.round(100*p.filter((v,j)=>v===rows[idx[j]][y]).length/p.length)}%`;
setOut({msg,predict,f,chart:algo==='linear'?{datasets:[{label:'Actual',data:pts(X,rows.map(r=>+r[y]))},{label:'Predicted (test)',pointRadius:7,data:pts(idx.map(i=>X[i]),p)}]}:null});win('First successful training')}
setMood('successful')}catch(e){setErr(e.message);setMood('idle')}};
const[q,setQ]=useState({}),[guess,setGuess]=useState('');
return <><label>Ready-made data<select value="" onChange={e=>{setText(SETS[e.target.value]);setOut()}}><option value="" disabled>Choose a dataset</option>{Object.keys(SETS).map(n=><option key={n}>{n}</option>)}</select></label>
<label>Upload CSV<input type="file" accept=".csv" onChange={e=>{const file=e.target.files[0];if(file)file.text().then(t=>{setText(t);setOut();win('First custom dataset')},()=>setErr('That file couldn’t be read.'))}}/></label>
<div className="scroll"><table><thead><tr>{cols.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{rows.slice(0,100).map((r,i)=><tr key={i}>{cols.map(c=><td key={c}><input aria-label={c} value={r[c]??''} onChange={e=>{edit(rows.map((x,j)=>j===i?{...x,[c]:e.target.value}:x));win('First custom dataset')}}/></td>)}<td><button aria-label="Delete row" onClick={()=>edit(rows.filter((_,j)=>j!==i))}>×</button></td></tr>)}</tbody></table></div>
<button onClick={()=>edit([...rows,Object.fromEntries(cols.map(c=>[c,'0']))])}>Add row</button>
<label>Algorithm<select value={algo} onChange={e=>{setAlgo(e.target.value);setOut()}}><option value="knn">Classify (k-Nearest Neighbours)</option><option value="linear">Predict a number (Linear Regression)</option><option value="kmeans">Cluster and find oddities (K-Means)</option></select></label>
{algo!=='kmeans'&&<label>Target column<select value={y} onChange={e=>{setT(e.target.value);setOut()}}>{cols.map(c=><option key={c}>{c}</option>)}</select></label>}
{algo!=='linear'&&<label>k: {k}<input type="range" min="1" max="6" value={k} onChange={e=>{setK(+e.target.value);setOut()}}/></label>}
<button onClick={run}>Train</button>{err&&<p role="alert">{err}</p>}{out&&<><h3>{out.msg}</h3>{out.chart&&<Plot data={out.chart}/>}
{out.predict&&<>{out.f.map(c=><label key={c}>{c}<input type="number" onChange={e=>setQ({...q,[c]:e.target.value})}/></label>)}<button onClick={()=>setGuess(out.f.every(c=>q[c])?String(out.predict(out.f.map(c=>+q[c]))):'Fill in every feature.')}>Predict</button><p>{guess}</p></>}</>}</>}
