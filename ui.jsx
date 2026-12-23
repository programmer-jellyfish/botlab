const {useState,useEffect,useRef,useMemo}=React, {createRoot}=ReactDOM;
function useSaved(key,init){const[v,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))??init}catch{return init}});useEffect(()=>{try{localStorage.setItem(key,JSON.stringify(v))}catch{}},[v]);return[v,set]}
function Plot({type='scatter',data}){const ref=useRef();useEffect(()=>{const c=new Chart(ref.current,{type,data,options:{animation:false}});return()=>c.destroy()},[type,data]);return <canvas ref={ref}/>}
function Bot({bot,mood='idle'}){const c=bot.color;return <svg className={'bot '+mood} viewBox="0 0 120 150" role="img" aria-label={bot.name+' is '+mood}>
<ellipse cx="60" cy="142" rx="38" ry="6" opacity=".2"/>
<path d="M60 30V12" stroke="#2b2148" strokeWidth="3"/>{bot.antenna==='Orb'?<circle cx="60" cy="10" r="7" fill="#e6a9c0"/>:<path d="M48 8h24l-12 10z" fill="#a9d9c8"/>}
<rect x="30" y="28" width="60" height="42" rx={bot.head==='Round'?21:8} fill={c}/><rect x="39" y="41" width="42" height="14" rx="7" fill="#2b2148"/><path d="M48 48h7M65 48h7" stroke="#a9f0d8" strokeWidth="3"/>
<path d="M36 76h48l-6 46H42z" fill={c}/><circle cx="60" cy="95" r="8" fill="#fff8ed"/>
<path d="M34 80l-14 30M86 80l14 30" stroke="#7b6ca8" strokeWidth="9" strokeLinecap="round"/>
{[42,78].map(x=><circle key={x} cx={x} cy="130" r="11" fill="#2b2148"/>)}</svg>}
