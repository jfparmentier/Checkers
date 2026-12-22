levels.push('Construire une position','L’art de l’échange','Le blocage','Le passage à dame','Les fins de partie','Élaborer un plan','Perfectionnement')
for(const u of [...advanced,...mastery]){
 const l=['v2-'+lessons.length,u.title,u.lesson,u.goal,u.hint]
 Object.assign(l,{level:u.t,size:u.items.length,items:u.items})
 lessons.push(l)
}
const skills=['Règles','Observation','Tactique','Jeu positionnel','Échanges','Blocages','Passage à dame','Finales','Plan stratégique','Perfectionnement']
const intervals=[1,3,7,14,30]
const day=86400000
function today(){
 const d=new Date()
 return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/day
}
function scheduleValid(d){
 return d.schedule===undefined||d.schedule&&typeof d.schedule==='object'&&!Array.isArray(d.schedule)&&Object.entries(d.schedule).every(([k,r])=>all.includes(k)&&r&&[r.stage,r.due,r.attempts,r.solo,r.errors].every(x=>Number.isSafeInteger(x)&&x>=0)&&r.stage<=intervals.length&&r.due<1000000)
}
function initSchedule(){
 data.schedule??={}
 for(const id of Object.keys(data.results)){
  data.schedule[id]??={stage:0,due:today(),attempts:0,solo:0,errors:0}
 }
}
function record(result){
 if(exam)return
 const id=data.id
 data.results[id]=Math.max(data.results[id]||0,result)
 initSchedule()
 const r=data.schedule[id],now=today()
 r.attempts++
 if(result===2){
  r.solo++
  if(now>=r.due){
   r.stage=Math.min(intervals.length,r.stage+1)
   r.due=now+intervals[r.stage-1]
  }
 }else{
  if(!result)r.errors++
  r.stage=0
  r.due=result===1?now+1:now
 }
 save()
}
function scheduled(){
 return Object.keys(data.schedule).sort((a,b)=>data.schedule[a].due-data.schedule[b].due)
}
const dueNow=()=>scheduled().filter(id=>data.schedule[id].due<=today())
const weak=()=>scheduled().filter(id=>!data.schedule[id].stage&&(data.results[id]<2||data.schedule[id].attempts))
let reviewQueue=null
function reviews(){
 const due=dueNow(),later=scheduled().filter(id=>data.schedule[id].due>today())
 function entry(id){
  const [i,j]=id.split('-').map(Number),r=data.schedule[id]
  const date=new Date(r.due*day).toLocaleDateString(language.locale,{day:'numeric',month:'short',timeZone:'UTC'})
  return item(lessons[i][1]+' · '+(j+1),r.due<=today()?'Revoir':date,`beginReview(['${id}'])`)
 }
 popup('Révisions',`<p>Après une réussite autonome, retrouve l’exercice dans 1, 3, 7, 14 puis 30 jours. Une erreur le remet à l’ordre du jour. Avec un indice, il revient demain.</p>
 ${due.length?item('Démarrer la séance',due.length+' →','beginReview(dueNow())',true):'<h3>Tu es à jour</h3>'}
 ${due.map(entry).join('')}${later.length?'<h3>À venir</h3>'+later.map(entry).join(''):''}
 ${!due.length&&!later.length?item('Commencer une leçon','→','catalog()',true):''}`)
}
function beginReview(queue){
 if(!queue.length)return reviews()
 openItem(queue[0],false,queue)
}
function stats(){
 const n=count(all)
 popup('Ma progression',`<div class="summary"><b>${n} / ${all.length}</b> exercices réussis</div>
 ${item('À réviser aujourd’hui',dueNow().length+' →','reviews()',true)}
 <p>Les barres indiquent les exercices réussis. La partie foncée représente ceux déjà réussis sans aide.</p>`+skills.map((v,t)=>{
 const b=group(t),n=count(b),solo=b.filter(id=>data.results[id]===2).length
 const records=b.map(id=>data.schedule[id]).filter(Boolean)
 const sum=field=>records.reduce((s,r)=>s+r[field],0)
 const score=data.scores?.[t]
 return `<details class="skill"><summary><span class="line">${v} <span>${n} / ${b.length}　⌄</span></span>
 <span class="track"><i style="width:${100*n/b.length}%"><i style="width:${100*solo/(n||1)}%"></i></i></span></summary>
 <p>${solo} acquis sans aide · ${n-solo} avec aide<br>${records.filter(r=>r.stage>=3).length} consolidés sur trois jours distincts ou plus<br>${sum('solo')} réussites autonomes sur ${sum('attempts')} tentatives depuis la V2, dont ${sum('errors')} erreurs au total.<br>Dernier test — ${Number.isInteger(score)?score+' / 5':'à passer'}</p>
 ${item('Travailler cette compétence','→','randomItem('+t+')')}</details>`
 }).join('')+'<hr>'+item('Choisir une leçon','→','catalog()')+item('S’entraîner','→','training()'))
}
function smallBoard(b,path){
 let html=''
 for(let i=0;i<100;i++){
 const j=Math.floor(i/2)+1
 if(i%10!==col(j)){html+='<i></i>';continue}
 const v=b[j]
 html+='<i class="dark '+(path.includes(j)?'mark':'')+'">'+(v?'<span class="disc '+(v<0?'black':'')+'">'+(Math.abs(v)===2?icon('crown'):'')+'</span>':'')+'</i>'
 }
 return '<span class="mini">'+html+'</span>'
}
function compare(){
 const options=[e.lines[0][0],e.alt]
 if(e.side)options.reverse()
 popup('Comparer deux positions',`<p>${l[3]}</p><div class="pair">${options.map((p,j)=>{
 const m=moves(e.a).find(m=>same(p,m.p))
 return `<button onclick="tryOption([${p}])">${smallBoard(play(e.a,m),p)}${j?'B':'A'} · ${notation(m)}</button>`
 }).join('')}</div><p>Chaque damier montre le résultat du premier coup. Les cases dorées indiquent son trajet. Choisis la position à jouer${e.lines[0].length>1?', puis termine la suite sur le damier':''}.</p>`)
 $('modal').classList.add('wide')
}
function tryOption(path){
 $('modal').close()
 route=[]
 for(const j of path)choose(j)
}
function resultNote(m){
 const end=m.p.at(-1),R=moves(a,-1)
 if(!R.length)return ownCount(a,-1)?'Les noirs ont encore des pièces mais aucun coup légal. Tu gagnes par blocage.':'La dernière pièce noire a disparu. Tu as gagné.'
 if(l.level>=8){
  const n=pieces(a,1).length-pieces(a,-1).length
  const material=n===0?'Même nombre de pièces.':(n>0?'Blancs':'Noirs')+' en avance de '+Math.abs(n)+(Math.abs(n)===1?' pièce.':' pièces.')
  return notation(m)+' · '+material+' '+(R[0].t.length?'Les noirs doivent prendre.':'Les noirs ont '+R.length+(R.length===1?' coup possible.':' coups possibles.'))
 }
 if(l.level===4)return 'Après la reprise en '+end+', chaque camp a perdu '+m.t.length+(m.t.length===1?' pièce.':' pièces.')+' '+l[2]
 if(l.level===3){
 const contacts=dirs.filter(([y,x])=>a[step(end,y,x)]>0).length
 return 'Case '+end+' · '+contacts+(contacts===1?' voisin blanc. ':' voisins blancs. ')+'Les noirs n’ont aucune prise immédiate.'
 }
 if(l.level===5)return 'Les noirs disposent de '+R.length+(R.length===1?' coup. ':' coups. ')+l[2]
 if(l.level===6&&a[end]===1)return 'Le pion en '+end+' est à '+row(end)+(row(end)===1?' rangée':' rangées')+' de la promotion. '+l[2]
 if(l.level===6&&a[end]===2&&R.every(r=>!r.t.includes(end)))return 'Ta dame est en '+end+'. Aucune prise noire immédiate ne peut la capturer.'
 if(l.level===7&&l[1]==='Sauver la nulle')return 'La dame noire ne peut pas te prendre au dernier coup. La partie est nulle.'
 return notation(m)+' · '+l[2]
}
function ownCount(a,s){return a.filter(v=>v*s>0).length}
let planning=false
function planStep(){
 $('panel').innerHTML=`<div class="eyebrow">${icon('target')} ${exam?'Évaluation · '+(exam.pos+1)+' / 5':'Exercice '+(num+1)+' sur '+l.size}</div>
 <h1>Quel plan est réalisable ?</h1>
 <p>Compare les trois objectifs pour les blancs. Choisis le seul possible, puis joue-le sur le damier.</p>
 <div class="plans">${e.plans.map((p,i)=>`<button onclick="selectPlan(${i})"><b>${'ABC'[i]}</b>${p}</button>`).join('')}</div>
 <p id="planNote" role="status"></p>
 ${exam?'<button class="demo" onclick="openItem(data.id)">Quitter le test</button>':'<button class="demo" onclick="selectPlan(-1)">'+icon('bulb')+' Voir le plan et passer à la pratique</button>'}`
 language.localize($('panel'))
 draw()
}
function selectPlan(i){
 if(!planning)return
 if(i!==e.answer){
  assisted=true
  if(exam)exam.missed.add(data.id)
  if(i>=0){
   if(!exam)record(0)
   const b=document.querySelectorAll('.plans button')[i]
   b.disabled=true
   $('planNote').textContent='Aucun coup ne remplit cette condition. '+l[4]
   language.localize($('panel'))
   return
  }
 }
 planning=false
 note=i<0?'Voici le plan à réaliser.':'Bon choix. Joue maintenant le plan retenu.'
 render()
}
