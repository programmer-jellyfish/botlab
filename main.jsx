const GOALS=['First successful training','First correct prediction','First discovered cluster','First successful maze navigation','First custom dataset'];
const GUIDE={'Supervised learning':'Learns from labelled examples. Spam filters and price estimates work this way.','Unsupervised learning':'Finds groups or oddities without labels. Used for customer segments and fraud alerts.','Reinforcement learning':'Learns by acting and receiving rewards. Used in robotics and games.','Training and testing':'Test on data the model never saw, or you only measure memory.','Overfitting and underfitting':'Overfitting memorises noise. Underfitting is too simple to see the pattern.','Responsible ML':'Biased or thin data gives biased answers. Keep people in charge of important decisions.'};
function App(){const[page,go]=useState('Home'),[bot,setBot]=useSaved('botlab-bot',{name:'Pip',color:'#9ea7e8',head:'Soft',antenna:'Orb'}),[done,setDone]=useSaved('botlab-done',[]),[mood,setMood]=useState('idle');
const win=a=>setDone(d=>d.includes(a)?d:[...d,a]),p={win,setMood},pick=(key,v)=>setBot({...bot,[key]:v});
const worlds=['Workshop','Forest','Realm'];
return <div className={'app '+page}><nav>{['Home','My Bot',...worlds,'Lab','Guide','Progress'].map(n=><button key={n} aria-current={page===n} onClick={()=>{go(n);setMood('idle')}}>{n}</button>)}</nav>
<aside><Bot bot={bot} mood={mood}/><b>{bot.name}</b><span>{done.length*100} XP, {mood}</span></aside>
<main>{page==='Home'?<><h1>Build a robot. Teach it to think.</h1><p>Feed {bot.name} data, watch it make mistakes and help it learn.</p><button onClick={()=>go('Workshop')}>Start learning</button><div className="cards">{worlds.map(w=><button className={w} key={w} onClick={()=>go(w)}>{w}</button>)}</div></>
:page==='My Bot'?<><h2>My Bot</h2><label>Name<input value={bot.name} onChange={e=>pick('name',e.target.value)}/></label><label>Colour<input type="color" value={bot.color} onChange={e=>pick('color',e.target.value)}/></label><label>Head<select value={bot.head} onChange={e=>pick('head',e.target.value)}><option>Soft</option><option disabled={!done.length}>Round</option></select></label><label>Antenna<select value={bot.antenna} onChange={e=>pick('antenna',e.target.value)}><option>Orb</option><option disabled={done.length<2}>Dish</option></select></label><p>Earn achievements to unlock the Round head (1) and Dish antenna (2).</p></>
:page==='Workshop'?<><Teacher {...p}/><h3>Predict house prices</h3><Lab key="w" mode="linear" {...p}/></>
:page==='Forest'?<><h2>The Pattern Forest</h2><p>No labels here. Change k and see how the groups and unusual rows change.</p><Lab key="f" mode="kmeans" {...p}/></>
:page==='Realm'?<Realm {...p}/>
:page==='Lab'?<><h2>Training Lab</h2><Lab key="l" {...p}/></>
:page==='Guide'?<><h2>Field Guide</h2>{Object.entries(GUIDE).map(([t,d])=><details key={t}><summary>{t}</summary><p>{d}</p></details>)}</>
:<><h2>Progress</h2><ul>{GOALS.map(g=><li key={g}>{done.includes(g)?'✓':'○'} {g}</li>)}</ul></>}</main></div>}
createRoot(document.getElementById('root')).render(<App/>);
