const startBoard=()=>position(range(20).map(i=>i+30),range(20))
const pieces=(b,s)=>squares.filter(i=>b[i]*s>0)
const sideName=s=>s===1?'Blancs':'Noirs'
const center=i=>[22,23,28,29].includes(i)
const border=i=>[0,9].includes(col(i))
function limitFor(b){
 for(const s of [1,-1]){
  const solo=pieces(b,s),other=pieces(b,-s)
  if(solo.length===1&&b[solo[0]]===2*s&&other.some(i=>b[i]===-2*s)){
   if(other.length===3)return 32
   if(other.length<=2)return 10
  }
 }
 return Infinity
}
// Une entrée représente la position après un demi-coup, avec le prochain trait.
function outcome(frames){
 const {b,s}=frames.at(-1)
 if(!moves(b,s).length)return 'Victoire des '+sideName(-s)+(pieces(b,s).length?' par blocage':' par capture')
 if(!pieces(b,-s).length)return 'Victoire des '+sideName(s)
 if(frames.filter(x=>x.s===s&&same(x.b,b)).length>=3)return 'Nulle par répétition'
 if(frames.length>50&&frames.slice(-50).every(x=>!x.m.t.length&&Math.abs(x.b[x.m.p.at(-1)])===2&&!x.promotion))return 'Nulle · 25 coups de dames par camp'
 const first=frames.findIndex(x=>limitFor(x.b)!==Infinity)
 if(first>=0&&frames.length-1-first>=limitFor(frames[first].b))return 'Nulle · limite de coups en finale'
 return ''
}
function after({b,s},m){
 const next=play(b,m)
 return {b:next,s:-s,m,promotion:b[m.p[0]]!==next[m.p.at(-1)]}
}
function value(b){
 let score=0
 for(const i of squares){
  const v=b[i]
  if(!v)continue
  const side=Math.sign(v),progress=side===1?9-row(i):row(i)
  let points=Math.abs(v)===2?325:100+progress*2+(progress===8?21:0)
  if(center(i))points+=6
  if(border(i))points-=3
  for(const x of [-1,1])if(b[step(i,side,x)]*side>0)points+=3
  score+=side*points
 }
 return score
}
// Recherche alpha-bêta avec approfondissement progressif et prolongation des prises.
function analyse(b,s,depth=4,budget=18000){
 let nodes=0,best=[]
 function search(board,turn,d,lo,hi,ply){
  if(++nodes>budget)throw stop
  const M=moves(board,turn)
  if(!M.length)return {score:-10000+ply,pv:[]}
  if(d<=0&&(!M[0].t.length||d<=-6))return {score:turn*value(board),pv:[]}
  let score=-Infinity,pv=[]
  for(const m of M){
   const r=search(play(board,m),-turn,d-1,-hi,-lo,ply+1)
   if(-r.score>score){score=-r.score;pv=[m,...r.pv]}
   lo=Math.max(lo,score)
   if(lo>=hi)break
  }
  return {score,pv}
 }
 const stop={},M=moves(b,s)
 for(let d=1;d<=depth;d++){
  try{
   const pass=M.map(m=>{
    const r=search(play(b,m),-s,d-1,-Infinity,Infinity,1)
    return {m,score:-r.score,pv:[m,...r.pv],depth:d}
   })
   best=pass.sort((a,b)=>b.score-a.score)
  }catch(err){if(err!==stop)throw err;break}
 }
 return best.length?best:M.map(m=>({m,score:s*value(play(b,m)),pv:[m],depth:0})).sort((a,b)=>b.score-a.score)
}
function computerMove(b,s,level){
 const list=analyse(b,s,[1,3,6][level],[1200,6500,35000][level])
 const pool=list.filter(r=>r.score>=list[0].score-[115,12,0][level])
 return pool[Math.floor(Math.random()*pool.length)].m
}
