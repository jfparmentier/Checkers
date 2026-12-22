// Les parties sont enregistrées sous forme de position initiale et de trajets.
const arena=(()=>{
 let mode='',frames=[],pos=0,study=null,game=null,paint=1,side=1,editing=[],advice='',message='',flipped=false,playing=false,stopAtNote=true
 const names=['Découverte','Intermédiaire','Avancé']
 const here=()=>frames[pos]
 const atEnd=()=>pos===frames.length-1
 const list=()=>data.games||[]
 function validGames(games){
  if(games===undefined)return true
  return Array.isArray(games)&&games.every(g=>g&&Array.isArray(g.b)&&g.b.length===51&&!g.b[0]&&g.b.every(x=>[-2,-1,0,1,2].includes(x))&&[1,-1].includes(g.s)&&[0,1,-1].includes(g.human)&&[0,1,2].includes(g.level)&&Number.isSafeInteger(g.date)&&Math.abs(g.date)<8640000000000000&&Array.isArray(g.paths)&&g.paths.every(p=>Array.isArray(p)&&p.length>=2&&p.every(x=>Number.isInteger(x)&&x>=1&&x<=50)))
 }
 function rebuild(g){
  const seq=[{b:g.b,s:g.s}]
  for(const p of g.paths){
   const f=seq.at(-1),m=moves(f.b,f.s).find(m=>same(p,m.p))
   if(!m)return null
   seq.push(after(f,m))
  }
  return seq
 }
 function switchMode(next){
  epoch++;busy=false;mode=next;route=[];last=[];playing=false;message='';advice='';flipped=false
  $('modal').close()
  document.body.classList.toggle('arena',!!mode)
  $('playNav').classList.toggle('active',!!mode)
  $('learnNav').classList.toggle('active',!mode)
  $('undoBtn').onclick=mode?back:undo
  $('resetBtn').onclick=mode?menu:resetGame
  $('resetBtn').title=mode?'Menu de jeu':'Recommencer'
  $('resetBtn').setAttribute('aria-label',$('resetBtn').title)
  $('resetBtn').innerHTML=icon(mode?'play':'reset')
 }
 function gameLabel(g){return g.human?'Ordinateur · '+names[g.level]:'Deux joueurs'}
 function menu(){
  if(playing)pauseReplay()
  const games=list()
  popup('Jouer et analyser',`
   ${games.length?item('Reprendre la dernière partie',games[0].paths.length+' coups','arena.load(0)',true):''}
   <h3>Nouvelle partie</h3>
   <div class="selects"><label>Adversaire<select id="opponent"><option value="1">Ordinateur · je joue les blancs</option><option value="-1">Ordinateur · je joue les noirs</option><option value="0">Deux joueurs sur ce damier</option></select></label>
   <label>Niveau de l’ordinateur<select id="strength">${names.map((n,i)=>'<option value="'+i+'" '+(i===1?'selected':'')+'>'+n+'</option>').join('')}</select></label></div>
   <button class="primary full" onclick="arena.begin()">Commencer la partie ${icon('right')}</button>
   <h3>Étudier</h3>
   ${item('Parties commentées','3 parties','arena.library()')}
   ${item('Damier libre','Composer →','arena.editor()')}
   ${games.length?item('Mes parties',games.length+' →','arena.archive()'):''}
   ${mode?item('Retour à la leçon','→','openItem(data.id)'):''}`)
  $('opponent').onchange=()=>{$('strength').disabled=$('opponent').value==='0'}
 }
 function archive(){
  popup('Mes parties',list().map((g,i)=>item(gameLabel(g)+' · '+new Date(g.date).toLocaleString(language.locale,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),g.paths.length+' coups','arena.load('+i+')')).join('')+item('Retour au jeu','←','arena.menu()'))
 }
 function library(){
  popup('Parties commentées','<p>Trois parties pédagogiques simulées. Arrête-toi aux moments clés pour proposer ton coup ou explorer une variante.</p>'+studies.map((g,i)=>item(g.title,g.paths.length+' coups','arena.study('+i+')')).join('')+item('Retour au jeu','←','arena.menu()'))
 }
 function load(i){
  const g=list()[i],seq=rebuild(g)
  if(!seq)return popup('Partie illisible','<p>Un mouvement enregistré est impossible.</p>')
  switchMode('match');game=g;frames=seq;pos=seq.length-1;study=null;flipped=game.human===-1
  sync();respond()
 }
 function begin(b=startBoard(),s=1,human=Number($('opponent').value),level=Number($('strength').value)){
  data.games??=[]
  data.games.unshift({b,s,human,level,date:Date.now(),paths:[]});save();load(0)
 }
 function showStudy(i){
  switchMode('study');study=studies[i];game=null
  frames=rebuild({b:startBoard(),s:1,paths:study.paths});pos=0;sync()
 }
 function editor(board=position([],[]),turn=1){
  switchMode('edit');game=null;study=null;paint=1;side=turn;editing=[]
  frames=[{b:board.slice(),s:side}];pos=0;sync()
 }
 function setBoard(b){
  editing.push(here().b);here().b=b;message='';sync()
 }
 function editPlay(ai){
  if(!pieces(a,1).length||!pieces(a,-1).length){message='Place au moins une pièce de chaque couleur.';status();return}
  begin(a,side,ai?side:0,1)
 }
 function sync(){
  a=here().b;route=[];last=here().m?.p||[];advice='';message='';renderArena()
 }
 function back(){
  if(busy)return
  if(route.length){route=[];message='';renderArena();return}
  if(mode==='edit'){if(editing.length)here().b=editing.pop();sync();return}
  if(pos)jump(pos-1)
 }
 function jump(i){
  if(i<0||i>=frames.length)return
  epoch++;busy=playing=false;pos=i;sync();respond()
 }
 function status(){
  $('turn').textContent=mode==='edit'?(message||'Composition'):busy?'Coup en cours…':message||('Trait aux '+sideName(here().s).toLowerCase())
  language.localize($('turn'))
  $('turn').classList.toggle('dark',here().s===-1)
  $('undoBtn').disabled=busy||(!route.length&&!(mode==='edit'?editing.length:pos))
 }
 function tap(j){
  if(busy||playing)return
  if(mode==='edit'){
   if(paint&&a[j]!==paint&&a.filter(x=>x*paint>0).length>=20){message='Maximum de 20 pièces par camp.';status();return}
   const b=a.slice()
   b[j]=paint===1&&j<=5?2:paint===-1&&j>=46?-2:paint
   setBoard(b);return
  }
  if(mode==='study'||!atEnd()){message='Utilise « Variante » pour jouer ici.';status();return}
  if(outcome(frames)||game.human&&game.human!==here().s)return
  const M=moves(a,here().s)
  if(route.length<=1&&M.some(m=>m.p[0]===j)){
   route=route[0]===j?[]:[j];message='';draw();return
  }
  const p=route.concat(j),ok=M.filter(m=>p.every((v,k)=>m.p[k]===v))
  if(!ok.length){message=M[0].t.length?'Prise majoritaire obligatoire':'Choisis une pièce mobile';status();return}
  if(p.length<ok[0].p.length){route=p;message='Continue la rafle';draw();return}
  commit(ok[0])
 }
 async function commit(m){
  const id=epoch
  busy=true;route=[];message='';advice='';renderArena()
  await animate(m,id)
  if(epoch!==id)return
  frames.push(after(here(),m));pos++;game.paths.push(m.p);game.date=Date.now();data.games=[game,...list().filter(g=>g!==game)];save()
  busy=false;sync();respond()
 }
 async function respond(){
  if(mode!=='match'||!atEnd()||!game.human||game.human===here().s||outcome(frames))return
  const id=epoch
  busy=true;renderArena()
  await pause(450)
  if(epoch!==id)return
  const m=computerMove(a,here().s,game.level)
  await commit(m)
 }
 function score(v){
  if(Math.abs(v)>9000)return v>0?'gain prévu':'perte prévue'
  return (v>0?'+':'')+(v/100).toFixed(2).replace('.',',')
 }
 function variation(r){return r.pv.slice(0,5).map(notation).join(' → ')}
 function explain(frame,r){
  const t=after(frame,r.m),R=moves(t.b,t.s)
  if(!R.length)return 'Ce coup termine la partie.'
  if(t.promotion)return 'Le pion est promu en dame.'
  if(R[0].t.length)return 'Prise imposée en réponse, par exemple '+notation(R[0])+'.'
  if(r.m.t.length)return 'La prise retire '+r.m.t.length+(r.m.t.length===1?' pièce':' pièces')+' sans reprise immédiate.'
  const j=r.m.p.at(-1)
  if(center(j))return 'Ce coup occupe le centre sans laisser de prise.'
  return 'Pas de prise immédiate. Il reste '+R.length+(R.length===1?' déplacement':' déplacements')+' au camp adverse.'
 }
 function inspect(){
  if(busy||playing)return
  const ranking=analyse(a,here().s,5,22000)
  if(!ranking.length)return
  const best=ranking[0],played=frames[pos+1]?.m
  const actual=played&&ranking.find(r=>same(r.m.p,played.p))
  advice=`<h3>Analyse des ${sideName(here().s).toLowerCase()}</h3>
   <p>${explain(here(),best)}</p>
   ${ranking.slice(0,3).map(r=>'<div class="pv"><b>'+variation(r)+'</b><span>'+score(r.score)+'</span></div>').join('')}
   ${actual?'<p>Coup joué · '+notation(played)+' ('+score(actual.score)+')</p>':''}
   <small>Estimations en pions pour le joueur au trait. Recherche locale sur ${best.depth} demi-coups, prolongée sur les prises.</small>`
  route=[best.m.p[0]];renderArena()
 }
 async function report(){
  const id=epoch,seq=frames
  popup('Analyse de la partie','<p id="scan"></p>')
  const rows=[]
  for(let i=0;i<seq.length-1;i++){
   if(id!==epoch||!$('modal').open||!$('scan'))return
   if(i%4===0){
    $('scan').textContent='Coups examinés · '+i+' / '+(seq.length-1)
    language.localize($('scan'))
    await pause(1)
   }
   const f=seq[i],m=seq[i+1].m
   if(game?.human&&f.s!==game.human)continue
   const ranking=analyse(f.b,f.s,3,4200),actual=ranking.find(r=>same(r.m.p,m.p)),best=ranking[0]
   if(best.score-actual.score>=10)rows.push({i,m,best,diff:best.score-actual.score})
  }
  if(id!==epoch||!$('modal').open||!$('scan'))return
  rows.sort((a,b)=>b.diff-a.diff)
  popup('Moments à revoir','<p>'+(rows.length?'Les écarts les plus importants selon une recherche rapide. Choisis un coup pour examiner la position avant de le jouer.':'Aucun écart d’au moins un dixième de pion à cette profondeur.')+'</p>'+rows.slice(0,8).map(x=>item((x.i+1)+'. '+sideName(seq[x.i].s)+' · '+notation(x.m),'Essayer '+notation(x.best.m),'arena.focus('+x.i+')')).join(''))
 }
 function focus(i){$('modal').close();jump(i);inspect()}
 function pauseReplay(){playing=false;busy=false;epoch++;sync()}
 async function replay(single=false){
  if(playing)return pauseReplay()
  if(atEnd())jump(0)
  const id=++epoch
  playing=true
  do{
   busy=true;route=[];renderArena()
   if(!single)await pause(demoTiming.betweenTurns)
   if(epoch!==id)return
   await animate(frames[pos+1].m,id,true)
   if(epoch!==id)return
   pos++;busy=false;sync()
  }while(!single&&!atEnd()&&!(stopAtNote&&study?.notes[pos]))
  playing=false;renderArena();respond()
 }
 function editPanel(){
  return `<div class="eyebrow">${icon('hash')} Atelier</div><h1>Damier libre</h1>
   <p>Choisis une pièce et place-la sur une case foncée. Les pions en dernière rangée deviennent des dames.</p>
   <div class="palette">${[1,2,-1,-2,0].map((v,i)=>`<button class="${paint===v?'active':''}" onclick="arena.brush(${v})" aria-label="${['Pion blanc','Dame blanche','Pion noir','Dame noire','Gomme'][i]}">${v?'<span class="disc '+(v<0?'black':'')+'">'+(Math.abs(v)===2?icon('crown'):'')+'</span>':icon('close')}</button>`).join('')}</div>
   <div class="line"><strong>Trait aux</strong><button class="button" onclick="arena.turn()">${sideName(side)} ⇄</button></div>
   <div class="actions"><button onclick="arena.clear()">Vider</button><button onclick="arena.initial()">Position initiale</button></div>
   <hr><button class="primary full" onclick="arena.editPlay(false)">Analyser et jouer à deux</button>
   <button class="demo" onclick="arena.editPlay(true)">Jouer contre l’ordinateur →</button>`
 }
 function panel(){
  const f=here(),end=outcome(frames.slice(0,pos+1)),move=f.m
  let text=study?.notes[pos]||(!move?'Les blancs avancent vers le haut du damier.':(sideName(-f.s)+' · '+notation(move)+(f.promotion?' · Promotion':move.t.length?' · '+move.t.length+(move.t.length===1?' prise':' prises'):'')))
  if(!move&&flipped)text='Les noirs avancent vers le haut du damier.'
  if(!move&&f.s===-1)text='Les noirs commencent cette position.'
  if(!move&&mode==='match'&&!same(f.b,startBoard()))text='Position personnalisée. '+sideName(f.s)+' au trait.'
  const title=study?study.title:game.human?'Contre l’ordinateur':'Deux joueurs'
  const controls=mode==='study'||!atEnd()
  const keys=study?Object.keys(study.notes).map(Number):[]
  const next=keys.find(k=>k>pos)
  const wc=pieces(a,1),bc=pieces(a,-1)
  return `<div class="eyebrow">${icon(study?'book':'play')}${study?'Partie commentée':game.human?names[game.level]+' · '+sideName(game.human):'Partie locale'}</div>
   <h1>${title}</h1>
   <div class="material">${[wc,bc].map((p,i)=>'<span>'+sideName(i?-1:1)+' <b>'+p.length+'</b> · ♛ '+p.filter(k=>Math.abs(a[k])===2).length+'</span>').join('')}</div>
   <div class="task"><div><strong>${end|| (busy&&!playing?'Coup en cours…':(controls?'Lecture · '+pos+' / '+(frames.length-1):'Trait aux '+sideName(f.s).toLowerCase()))}</strong><p>${text}</p></div></div>
   <div class="strip">
   <button title="Début" onclick="arena.jump(0)" ${!pos||busy?'disabled':''}>|‹</button>
   <button title="Précédent" onclick="arena.jump(${pos-1})" ${!pos||busy?'disabled':''}>${icon('left')}</button>
   ${controls?`<button onclick="arena.replay()" ${busy&&!playing?'disabled':''}>${playing?'Pause':atEnd()?'Revoir':'Lecture'}</button>`:''}
   <button title="Coup suivant" onclick="arena.replay(true)" ${atEnd()||busy?'disabled':''}>${icon('right')}</button>
   <button title="Fin" onclick="arena.jump(${frames.length-1})" ${atEnd()||busy?'disabled':''}>›|</button>
   </div>
   ${study?`<button class="demo" onclick="arena.jump(${next??0})" ${busy?'disabled':''}>${next?'Moment clé suivant →':'Revenir au début'}</button>`:''}
   <div class="log">${frames.slice(1).map((x,i)=>`<button class="${pos===i+1?'active':''}" onclick="arena.jump(${i+1})" ${busy?'disabled':''}>${i%2?'':(1+i/2)+'. '}${notation(x.m)}</button>`).join('')||'Les coups apparaîtront ici.'}</div>
   <div class="actions"><button onclick="arena.inspect()" ${busy||end?'disabled':''}>${icon('chart')} Analyser</button><button class="primary" onclick="arena.branch()" ${busy||end?'disabled':''}>Variante</button></div>
   ${advice?'<div class="advice">'+advice+'</div>':''}
   ${frames.length>1?`<button class="demo" onclick="arena.report()" ${busy?'disabled':''}>Analyser la partie</button>`:''}
   <div class="line"><button class="demo" onclick="arena.editHere()" ${busy?'disabled':''}>Modifier la position</button><button class="demo" onclick="arena.flip()" ${busy?'disabled':''}>Retourner ↻</button></div>`
 }
 function renderArena(){
  $('panel').innerHTML=mode==='edit'?editPanel():panel()
  language.localize($('panel'))
  const active=$('panel').querySelector('.log .active')
  if(active)active.parentNode.scrollTop=active.offsetTop-25
  draw()
 }
 function branch(){
  const f=here()
  popup('Essayer une variante','<p>La partie originale restera disponible. Une nouvelle partie commence à cette position avec le trait aux '+sideName(f.s).toLowerCase()+'.</p>'+item('Contre l’ordinateur','→','arena.fork(true)',true)+item('Jouer les deux camps','→','arena.fork(false)'))
 }
 return {menu,begin,library,archive,load,study:showStudy,editor,editPlay,jump,inspect,report,focus,replay,branch,tap,status,validGames,
 get active(){return !!mode},get side(){return mode?here().s:1},get flipped(){return flipped},
 leave(){if(mode){switchMode('');$('turn').classList.remove('dark')}},
 fork(ai){begin(a,here().s,ai?here().s:0,game?.level??1)},
 brush(v){paint=v;renderArena()},turn(){side=-side;here().s=side;renderArena()},
 editHere(){editor(a,here().s)},clear(){setBoard(position([],[]))},initial(){setBoard(startBoard())},
 flip(){flipped=!flipped;draw()}
 }
})()
