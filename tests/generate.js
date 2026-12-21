const banks={},used=new Set()
let seed=1979
function rand(n){seed=seed*16807%2147483647;return seed%n}
function put(k,a,lines,n=10){
 if(!lines.length)return
 const b=banks[k]??=[]
 if(b.length>=n||used.has(a.join()))return
 used.add(a.join())
 b.push({a,lines:lines.map(l=>l.map(m=>m.p))})
}
const start=position(range(20).map(i=>i+30),range(20))
put('move',start,moves(start).map(m=>[m]))
function randomBoard(w,b,K,B){
 const a=position([],[])
 for(let s of [1,-1])for(let i=0;i<(s>0?w:b);i++){
 let j;do j=1+rand(45)+(s>0?5:0);while(a[j])
 a[j]=s*((s>0?K:B)&&!i?2:1)
 }
 return a
}
for(let z=0;z<6500;z++){
 let a=randomBoard(2+rand(4),2+rand(4),z%4===0,z%7===0)
 const M=moves(a),t=M[0]?.t.length
 if(t==null)continue
 const filter=(k,f)=>put(k,a,M.filter(f).map(m=>[m]))
 if(t){
 if(t===1&&!a.includes(2)){
 filter('take',m=>m.p[1]<m.p[0])
 filter('back',m=>m.p[1]>m.p[0])
 }
 if(t>=2&&!a.includes(2)){
 if(z%2)filter('chain',()=>true)
 if(squares.some(i=>a[i]===1&&dirs.some(([y,x])=>{
 const j=step(i,y,x),k=j&&step(j,y,x)
 return k&&a[j]<0&&!a[k]&&!M.some(m=>m.p[0]===i&&m.p[1]===k)
 })))filter('major',()=>true)
 }
 if(a.includes(2))filter('king',m=>a[m.p[0]]===2&&Math.abs(row(m.p[1])-row(m.p[0]))>2)
 continue
 }
 if(!a.includes(2)&&!a.includes(-2)&&a.indexOf(1)>15)filter("move",()=>true)
 if(!a.includes(2))filter('crown' ,m=>m.p[1]<=5)
 const ev=M.map(m=>{
 let b=play(a,m),R=moves(b,-1)
 let hurt=R[0]?.t.length||0
 let reply=R.length===1&&hurt?moves(play(b,R[0]))[0]?.t.length:0
 return {m,hurt,reply,pass:R.some(r=>b[r.p[0]]===-1&&r.p.at(-1)>45),lost:R.some(r=>r.t.includes(m.p[1]))}
 })
 const select=(k,f)=>{if(ev.some(e=>!f(e)))put(k,a,ev.filter(f).map(e=>[e.m]))}
 if(a.includes(2)){if(ev.some(e=>e.lost&&a[e.m.p[0]]===2))select('safeKing',e=>a[e.m.p[0]]===2&&!e.hurt);continue}
 if(a.includes(-2))continue
 if(ev.some(e=>e.lost))select('safe',e=>!e.hurt)
 const threat=moves(a,-1)
 if(threat.length===1&&threat[0].t.length===1){
 const victim=threat[0].t[0]
 select('flee',e=>e.m.p[0]===victim&&!e.hurt)
 select('guard',e=>e.m.p[0]!==victim&&!e.hurt)
 }
 if(ev.some(e=>e.hurt>=2))select('avoid',e=>!e.hurt)
 if(ev.some(e=>e.pass))select('stop',e=>!e.pass&&!e.hurt)
 select('swap',e=>e.hurt===1&&e.reply===1)
}
for(let z=0;z<100;z++){
 let a=randomBoard(2,1,false,false)
 put('win',a,moves(a).filter(m=>m.t.length).map(m=>[m]))
}
function tactics(a,depth){
 const M=moves(a)
 if(!M.length||M[0].t.length)return
 if(M.some(m=>m.p[1]<=5&&a[m.p[0]]===1)&&seed%10!==0)return
 const pool={}
 function find(b,L,loss){
 for(let m of moves(b)){
 if(m.t.length)continue
 const c=play(b,m),R=moves(c,-1)
 if(R.length!==1||!R[0].t.length)continue
 const r=R[0],d=play(c,r),F=moves(d),l=loss+r.t.length
 if(!F[0]?.t.length){if(depth&&!L.length&&l===1)find(d,[m,r],1);continue}
 for(const f of F){
 if(f.t.length<=l)continue
 let tags=[]
 if(L.length){if(l===2)tags=['double']}
 else if(a.includes(2)){if(d[f.p[0]]===2)tags=['sweep']}
 else if(l>1)tags=['gift']
 else{
 const end=f.p.at(-1),v=r.p.at(-1)
 if(f.t.length===2)tags.push('sac')
 if(f.t.includes(v))tags.push('pull')
 
 if(f.p.includes(r.p[0]))tags.push('clear')
 if(f.p.some((n,i)=>i&&n>f.p[i-1]))tags.push('reverse')
 if(end<=5&&d[f.p[0]]===1)tags.push('break')
 if(f.t.length>=3)tags.push('triple')
 if(col(v)===0||col(v)===9||row(v)===9||row(v)===0)tags.push('edge')
 if(!f.t.includes(v))tags.push('divert')
 if(f.t.some(i=>a[i]===-2||i===v&&a[r.p[0]]===-2))tags.push('hunt')
 if(r.t[0]!==m.p[1])tags.push('wait')
 if(f.p[0]===m.p[1])tags.push('prepare')
 if(f.t.length===a.filter(x=>x<0).length)tags.push('finish')
 if(f.p.length>=3&&Math.sign(col(f.p[1])-col(f.p[0]))!==Math.sign(col(f.p[2])-col(f.p[1])))tags.push('turn')
 }
 for(let k of tags)(pool[k]??=[]).push([...L,m,r,f])
 }
 }
 }
 find(a,[],0)
 for(let k of Object.keys(pool).sort((a,b)=>(banks[a]?.length||0)-(banks[b]?.length||0)))put(k,a,pool[k])
}
for(let i=0;i<320000;i++)tactics(randomBoard(3+rand(4),2+rand(5),i%8===0,i%6===1),i%3===0)
console.log(Object.fromEntries(Object.entries(banks).map(([k,b])=>[k,b.length])))
require('fs').writeFileSync('positions.js','const banks='+JSON.stringify(banks)+'\n')
