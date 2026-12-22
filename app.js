const paths={
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
 target:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M18 12a6 6 0 1 1-12 0a6 6 0 1 1 12 0M13 12a1 1 0 1 1-2 0a1 1 0 1 1 2 0',
 chart:'M5 20V12M12 20V4M19 20V8',
 gear:'M10 2h4l.6 2.5 2 .9 2.3-1.1 2.7 3.6-1.8 2 .2 2.5 2 1.7-1.9 4.1-2.6-.4-2 1.4L15 22H9l-.6-2.8-2-1.4-2.6.4L2 14l2-1.7.2-2.5-1.8-2L5 4.3l2.4 1.1 2-.9ZM16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0',
 left:'M15 6l-6 6 6 6',right:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
 undo:'M9 5L3 11l6 6M4 11h10q7 0 7 8',reset:'M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6',
 hash:'M10 3L6 21M18 3l-4 18M4 9h17M3 15h17',
 crown:'M3 6l5 4 4-6 4 6 5-4-2 11H5ZM6 20h12',
 play:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M10 8l6 4-6 4Z',
 bulb:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9ZM10 21h4',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 check:'M4 12l5 5L20 6',close:'M6 6l12 12M6 18L18 6'
}
const icon=(k,n=19)=>`<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const $=id=>document.getElementById(id)
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)))
language.init()
const key='damier-v1',all=lessons.flatMap((l,i)=>l.items.map((_,j)=>i+'-'+j))
function valid(d){
 return d&&arena.validGames(d.games)&&scheduleValid(d)&&(!d.scores||typeof d.scores==='object')&&all.includes(d.id)&&d.results&&typeof d.results==='object'&&!Array.isArray(d.results)&&Object.keys(d.results).every(k=>all.includes(k)&&[0,1,2].includes(d.results[k]))
}
let data={id:'0-0',results:{},numbers:false}
try{const d=JSON.parse(localStorage.getItem(key));if(valid(d))data=d}catch{$('warning').hidden=false}
initSchedule()
function save(){const n=dueNow().length;$('due').textContent=n>99?'99+':n||'';try{localStorage.setItem(key,JSON.stringify(data));return true}catch{$('warning').hidden=false;return false}}
let index,num,l,e,a,lines,route,busy,epoch=0,history,finished,note,error,help,assisted,last,preview
const count=ids=>ids.filter(id=>data.results[id]>0).length
const ids=i=>lessons[i].items.map((_,j)=>i+'-'+j)
const group=t=>all.filter(k=>lessons[parseInt(k)].level===t)
let exam=null,example=false
function openItem(id,keepExam=false,queue=null){
 arena.leave()
 reviewQueue=queue
 if(!keepExam)exam=null
 if(!all.includes(id))return
 $('modal').close()
 data.id=id;save()
 ;[index,num]=id.split('-').map(Number)
 l=lessons[index];e=l.items[num];assisted=false;planning=!!e.plans
 if(e.topic)l={...l,2:e.lesson,3:e.goal,4:e.hint}
 resetGame()
}
function changeLesson(d){if(lessons[index+d])openItem((index+d)+'-0')}
function resetGame(){
 example=false;epoch++;a=e.a;lines=e.lines;route=[];history=[];last=[]
 finished=busy=error=preview=false;help=0;note=''
 render()
}
function render(){
 const t=l.level
 $('crumb').innerHTML=`<span class="badge">Niveau ${t+1}</span> ${levels[t]} ${icon('down',16)}`
 $('counter').textContent='Leçon '+(index-lessons.findIndex(x=>x.level===t)+1)+' sur '+lessons.filter(x=>x.level===t).length
 $('prev').disabled=!index;$('next').disabled=index===lessons.length-1
 language.localize(document.querySelector('.lessonTop'))
 if(planning)return planStep()
 const progress=ids(index).map((id,j)=>`<button class="${j===num?'current':data.results[id]?'done':''}" aria-label="Exercice ${j+1}" onclick="openItem('${id}')"></button>`).join('')
 const goal=example?(finished?'Exemple terminé':'Exemple de la leçon'):finished?(preview?'Démonstration terminée':'Bien joué !'):error?'À revoir':busy?'Observe la suite':history.length&&t>=3?'Termine la suite · '+l[3]:history.length?(lines[0].length===1?'À toi de reprendre !':'Prépare le deuxième sacrifice.') : l[3]
 const desc=note||(!history.length&&!finished?((t===2||t>=3&&e.lines[0].length>1&&!l[3].includes('seule réponse'))?'Force une seule réponse possible à chaque tour des noirs.':index===0?'Sélectionne un pion blanc, puis sa case de destination.':'Sélectionne une pièce blanche et joue sur les cases marquées.'):'')
 $('panel').innerHTML=`<div class="eyebrow">${icon('book')} ${exam?'Évaluation · '+(exam.pos+1)+' / 5':reviewQueue?'Révision · '+reviewQueue.length+' à faire':'La leçon'}</div><h1>${l[1]}</h1><p>${l[2]}</p>
 <button class="demo" onclick="demo(true)" ${busy?'disabled':''}>${icon('play')} Voir la démonstration</button>
 ${e.alt&&!exam&&!busy&&!finished&&!error&&!history.length?'<button class="demo compare" onclick="compare()">'+icon('eye')+' Comparer deux coups</button>':''}<hr>
 <div class="practice"><div class="meta">Exercice ${num+1} sur ${l.size} <span>${data.results[data.id]===2?'✓ Acquis':data.results[data.id]===1?'Avec aide':''}</span></div>
 <div class="segments">${progress}</div>
 <div class="task ${error?'error':''}" role="status">${icon(finished?'check':error?'undo':'target',22)}<div><strong>${goal}</strong><p>${desc}</p></div></div>
 <div class="actions">${finished?`<button onclick="resetGame()">${example?"Retour à l’exercice":"Rejouer"}</button>${preview?'':`<button class="primary" onclick="advance()">${exam?(exam.pos===4?'Résultats':'Continuer'):reviewQueue?'Continuer':num+1===l.size?'Bilan':'Continuer'} ${icon('right')}</button>`}`:error?`<button onclick="undo()">Réessayer</button><button onclick="hint()" class="primary">Indice</button>`:`<button onclick="hint()" ${busy?'disabled':''}>${icon('bulb')} Indice</button><button class="primary" onclick="demo()" ${busy?'disabled':''}>${icon('eye')} Solution</button>`}</div></div>`
 if(t===9&&!exam)$('panel').insertAdjacentHTML('beforeend','<button class="demo" onclick="arena.library()">'+icon('book')+' Parties commentées</button>')
 if(t>=8&&!exam&&!busy)$('panel').insertAdjacentHTML('beforeend','<button class="demo compare" onclick="arena.editor(e.a)">'+icon('chart')+' Explorer la position initiale</button>')
 if(exam){
  $('panel').querySelector('.demo').remove()
  $('panel').querySelector('.segments').remove()
  $('panel').querySelector('.meta').textContent='Premier essai sans aide'
  $('panel').querySelector('p').remove()
  $('panel').querySelector('.actions').innerHTML=finished||error?'<button class="primary" onclick="advance()">Continuer →</button>':'<button onclick="openItem(data.id)">Quitter le test</button>'
 }
 language.localize($('panel'))
 draw()
}
function draw(){
 const board=$('board')
 board.classList.toggle('flipped',arena.flipped)
 board.replaceChildren()
 const visible=a.slice()
 if(route.length>1){visible[route[0]]=0;visible[route.at(-1)]=a[route[0]]}
 const options=route.length?moves(a,arena.side).filter(m=>route.every((v,i)=>v===m.p[i])).map(m=>m.p[route.length]):[]
 for(let i=0;i<100;i++){
 const j=Math.floor(i/2)+1
 if(i%10!==col(j)){board.append(document.createElement('div'));continue}
 const b=document.createElement('button'),v=visible[j]
 b.setAttribute('aria-label','Case '+j+' '+(v?(Math.abs(v)===2?(v>0?'dame blanche':'dame noire'):(v>0?'pion blanc':'pion noir')):'libre'))
 b.className=route.at(-1)===j?'sel':options.includes(j)?'dest':last.includes(j)?'last':''
 b.innerHTML=(data.numbers?'<small>'+j+'</small>':'')+(v?`<span class="disc ${v<0?'black':''}">${Math.abs(v)===2?icon('crown'):''}</span>`:'')
 b.onclick=()=>arena.active?arena.tap(j):choose(j)
 board.append(b)
 }
 $('turn').textContent=busy?'Coup en cours…':finished?'Exercice terminé':error?'Coup à revoir':'Aux blancs de jouer'
 $('undoBtn').disabled=busy||(!history.length&&!route.length&&!finished&&!error)
 $('nums').classList.toggle('on',!!data.numbers)
 if(arena.active)arena.status()
 language.localize(document.querySelector('.game'))
}
function toggleNumbers(){data.numbers=!data.numbers;save();draw()}
function hint(){
 if(error)undo()
 assisted=true;help++
 const p=lines[0][0]
 note=help===1&&!history.length?l[4]:help<=2?'Commence par la case '+p[0]+'.':'Joue les cases '+p.join(' → ')+'.'
 if(help>1||history.length){route=[p[0]];data.numbers=true;save()}
 render()
}
function undo(){
 if(route.length){route=[];note='';render();return}
 if(finished||!history.length)return resetGame()
 const h=history.pop();a=h.a;lines=h.lines;last=[];note='';error=false;render()
}
function choose(j){
 if(planning){$('planNote').textContent='Choisis d’abord un des trois plans.';language.localize($('planNote'));return}
 if(busy||finished||error)return
 const M=moves(a)
 if(route.length<=1&&a[j]>0&&M.some(m=>m.p[0]===j)){
 route=route[0]===j?[]:[j];draw();return
 }
 const path=route.concat(j),ok=M.filter(m=>path.every((x,i)=>m.p[i]===x))
 if(!ok.length){
 if(exam&&route.length)exam.missed.add(data.id)
 note=M[0].t.length?'Prise obligatoire. Choisis la rafle qui capture le plus de pièces.':route.length?'Choisis une case marquée en jaune.':'Sélectionne une pièce blanche qui peut jouer.'
 render();return
 }
 if(ok[0].p.length>path.length){route=path;note='Continue la rafle avec la même pièce.';render();return}
 history.push({a,lines})
 route=[];run(ok[0],false)
}
const pause=ms=>new Promise(r=>setTimeout(r,ms))
const demoTiming={start:1500,move:950,betweenJumps:550,betweenTurns:1600}
async function animate(m,id,show=false){
 const duration=show?demoTiming.move:300
 for(let i=1;i<m.p.length;i++){
 if(epoch!==id)return
 const cells=$('board').querySelectorAll('button'),from=cells[m.p[0]-1].querySelector('.disc'),to=cells[m.p[i]-1]
 const x=to.offsetLeft-cells[m.p[0]-1].offsetLeft,y=to.offsetTop-cells[m.p[0]-1].offsetTop
 from.style.zIndex=5
 from.style.transition='transform '+duration+'ms ease'
 from.style.transform='translate('+x+'px,'+y+'px)'
 await pause(duration+(show&&i<m.p.length-1?demoTiming.betweenJumps:45))
 }
 if(epoch!==id)return
 a=play(a,m);last=m.p;draw()
}
async function run(m,show){
 const id=epoch
 busy=true;note=(show?'Observe le coup des blancs · ':'Coup blanc ')+notation(m);render()
 if(show)await pause(demoTiming.start)
 while(true){
 await animate(m,id,show);if(id!==epoch)return
 const good=lines.filter(L=>same(m.p,L[0]))
 if(!good.length){
 if(exam)exam.missed.add(data.id)
 const R=moves(a,-1),r=R.find(r=>r.t.length||a[r.p[0]]===-1&&r.p.at(-1)>45)
 note='Ce coup est légal, mais l’objectif reste à atteindre. '+l[4]
 if(r){
 note='Après '+notation(m)+', les noirs jouent '+notation(r)+(r.t.length?' et prennent '+r.t.length+' pièce(s).':' et passent à dame.')+' '+l[4]
 render();await pause(380);if(id!==epoch)return
 await animate(r,id);if(id!==epoch)return
 }
 busy=false;error=true;assisted=true
 record(0);render();return
 }
 if(good[0].length===1){
 busy=false;finished=true;preview=show
 note=show?(example?'À toi de retrouver le même principe sur le damier.':'Rejoue maintenant la position sans la solution.'):index===0?'Ton pion a avancé en diagonale sur une case libre.':notation(m)+' · '+(m.t.length?'Tu as pris '+m.t.length+' pièce(s). ':'')+'Objectif atteint.'
 if(!show){if(l.level>=3)note=resultNote(m);record(assisted?1:2)}
 render();return
 }
 const r=moves(a,-1).find(r=>same(r.p,good[0][1]))
 note='Réponse forcée des noirs · '+notation(r);render()
 await pause(show?demoTiming.betweenTurns:450);if(id!==epoch)return
 await animate(r,id,show);if(id!==epoch)return
 lines=good.map(L=>L.slice(2))
 if(!show){busy=false;note='Les noirs viennent de jouer '+notation(r)+'.'+(l.level===4?' Reprends autant de pièces que tu en as perdu.':'');render();return}
 m=moves(a).find(m=>same(m.p,lines[0][0]))
 note='Suite des blancs · '+notation(m);render()
 await pause(demoTiming.betweenTurns);if(id!==epoch)return
 }
}
function demo(other=false){
 resetGame()
 if(other){
  example=true
  const examples=l.items.filter(x=>x!==e&&x.topic===e.topic)
  const alt=examples[num%examples.length]||e
  if(alt===e)assisted=true
  a=alt.a;lines=alt.lines
 }else{
  assisted=true;record(0)
 }
 run(moves(a).find(m=>same(m.p,lines[0][0])),true)
}
function popup(title,body){
 const d=$('modal');d.classList.remove('wide')
 d.innerHTML=`<div class="line"><h2>${title}</h2><button class="close" onclick="$('modal').close()" aria-label="Fermer">${icon('close')}</button></div>`+body
 language.localize(d);d.showModal();d.scrollTop=0
}
function item(text,side,fn,active=false){
 return `<button class="item ${active?'active':''}" onclick="${fn}"><span>${text}</span><span>${side}</span></button>`
}
function catalog(){
 popup('Mon parcours',levels.map((name,t)=>`<details class="level" ${l.level===t?'open':''}><summary>${t+1}. ${name} <small>${count(group(t))} / ${group(t).length}</small></summary>`+lessons.map((lesson,i)=>lesson.level!==t?'':item(lesson[1],count(ids(i))+' / '+lesson.size,`openItem('${ids(i).find(k=>!data.results[k])||ids(i)[0]}')`,i===index)).join('')+'</details>').join(''))
 $('modal').querySelector('.active')?.scrollIntoView({block:'nearest'})
}
function startExam(t){
 const pool=lessons.flatMap((l,i)=>l.level===t?[i]:[])
 const questions=range(5).map(()=>{
 const choices=ids(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
 return choices[Math.floor(Math.random()*choices.length)]
 })
 exam={questions,pos:0,missed:new Set(),t}
 openItem(questions[0],true)
}
function advance(){
 if(reviewQueue){const tail=reviewQueue.slice(1);reviewQueue=null;if(!tail.length)render();return beginReview(tail)}
 if(exam){
 if(++exam.pos<5)return openItem(exam.questions[exam.pos],true)
 const {missed,t}=exam,score=5-missed.size
 data.scores??={}
 data.scores[t]=score;save()
 exam=null
 openItem(data.id)
 popup('Résultat · '+score+' / 5','<p>'+(score>=4?'Tu peux poursuivre le parcours.':'Revois ces notions avant de refaire le test.')+'</p>'+[...missed].map(k=>item(lessons[parseInt(k)][1],'Revoir',`openItem('${k}')`)).join('')+item('Mon parcours','→','catalog()',true))
 return
 }
 const nextId=all[all.indexOf(data.id)+1]
 if(num+1<l.size)return openItem(nextId)
 const missing=ids(index).find(k=>!data.results[k])
 popup('Bilan de la leçon',(lessons[index+1]?.level!==l.level?item('Évaluation du niveau','5 exercices','startExam('+l.level+')',true):'')+`<p>${count(ids(index))} exercices réussis sur ${l.size}, dont ${ids(index).filter(k=>data.results[k]===2).length} sans aide.</p><p>${l[2]}</p>`+(missing?item('Compléter la leçon','→',`openItem('${missing}')`):'')+(nextId?item('Leçon suivante','→',`openItem('${nextId}')`,true):item('Voir ma progression','→','stats()',true)))
}
function randomItem(t){
 const b=t===-1?weak():group(t)
 openItem(b[Math.floor(Math.random()*b.length)])
}
function training(){
 const n=weak().length
 popup('Entraînement','<p>Choisis un niveau pour jouer une position au hasard.</p>'+levels.map((v,t)=>item(v,group(t).length+' exercices','randomItem('+t+')')).join('')+(n?item('Revoir mes difficultés',n,'randomItem(-1)',true):'<p>Les exercices manqués ou réussis avec aide apparaîtront ici.</p>')+'<hr><h3>Évaluations</h3><p>5 leçons tirées au sort, sans indice. Vise au moins 4 réussites au premier essai. Les tests sont indépendants du parcours.</p>'+levels.map((v,t)=>item(v,Number.isInteger(data.scores?.[t])?data.scores[t]+' / 5':'Tester','startExam('+t+')')).join(''))
}
function settings(){
 popup('Réglages',`<p><label><input type="checkbox" onchange="toggleNumbers()" ${data.numbers?'checked':''}> Numéroter les cases de 1 à 50</label></p><h3>Sauvegarde locale</h3><p>La progression reste dans ce navigateur. Les parties et les leçons sont incluses. Exporte une copie avant de déplacer le dossier ou de changer de navigateur.</p><div class="actions"><button onclick="exportData()">Exporter</button><label class="button">Importer<input hidden type="file" accept=".json" onchange="importData(this)"></label></div>
 <hr><h3>Recommencer le parcours</h3>
 <p>Tes parties et tes réglages seront conservés.</p>
 <button class="button danger" onclick="confirmProgressReset()">Effacer ma progression</button>`)
}
function confirmProgressReset(){
 popup('Effacer ta progression ?',`<p>Les résultats des exercices et des évaluations, les statistiques et le calendrier de révision seront supprimés pour les 10 niveaux.</p>
 <p>Tu reprendras à la première leçon. Tes parties et tes réglages seront conservés.</p>
 <p>Pour pouvoir revenir en arrière, exporte une copie avant de confirmer.</p>
 <button class="demo" onclick="exportData()">Exporter une copie</button>
 <div class="actions"><button id="cancelReset" onclick="settings()">Annuler</button><button class="danger" onclick="resetProgress()">Confirmer l’effacement</button></div>`)
 $('cancelReset').focus()
}
function resetProgress(){
 data={...data,id:'0-0',results:{},scores:{},schedule:{}}
 const stored=save()
 if(!arena.active)openItem(data.id)
 popup(stored?'Progression effacée':'Stockage indisponible',`<p>${stored?'Le parcours repart de la première leçon.':'La remise à zéro vaut uniquement pour cette session. Le navigateur n’a pas pu enregistrer la modification.'} Tes parties et tes réglages sont conservés.</p>
 <button class="primary full" onclick="$('modal').close()">${arena.active?'Retour au damier':'Commencer la première leçon'}</button>`)
}
function exportData(){
 const b=document.createElement('a')
 b.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));b.download='damier.json';b.click();setTimeout(()=>URL.revokeObjectURL(b.href),2000)
}
async function importData(input){
 if(!input.files.length)return
 try{
 const d=JSON.parse(await input.files[0].text())
 if(!valid(d))throw Error()
 if(confirm(language.translate('Remplacer la progression actuelle par cette sauvegarde ?'))){data=d;initSchedule();openItem(d.id)}
 }catch{alert(language.translate('Sauvegarde invalide.'))}
}
openItem(data.id)
