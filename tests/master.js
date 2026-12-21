let seed=435
const rnd=n=>(seed=seed*16807%2147483647)%n
const mastery=[]
const used=new Set([...lessons,...advanced].flatMap(l=>l.items.map(e=>e.a.join())))
const src=m=>m.p[0],end=m=>m.p.at(-1),quiet=M=>M.length&&!M[0].t.length
const countWing=(a,left)=>pieces(a,1).filter(i=>(col(i)<5)===left).length
const mobility=(b,s)=>moves(b,s).length
const connection=(b,i)=>dirs.filter(([y,x])=>b[step(i,y,x)]>0).length

function unit(title,lesson,goal,hint,f,limit=80){
 mastery.push({title,lesson,goal,hint,f,limit,t:mastery.length<10?8:9,items:[]})
}
unit('Lire le rapport de forces','Commence par le matériel, puis vérifie la menace la plus proche. Un avantage disparaît vite après une rafle.','Avec ton avantage numérique, évite toute prise et conserve un contact blanc en diagonale à l’arrivée.','Cherche une case soutenue et inspecte la case libérée.',c=>c.safe&&pieces(c.a,1).length>pieces(c.a,-1).length&&connection(c.b,c.j))
unit('Compter les temps','Mesure le développement en additionnant les rangées parcourues depuis la base. À matériel égal, un décalage entre les ailes mérite attention.','Fais avancer un pion de l’aile la moins développée sans donner de prise. Compare les sommes de rangées parcourues, pas les effectifs.','Un blanc de 46 à 50 vaut zéro temps, un blanc de 41 à 45 en vaut un.',c=>c.safe&&pieces(c.a,1).reduce((sum,k)=>sum+(9-row(k))*((col(c.i)<5)===(col(k)<5)?1:-1),0)<0)
unit('Repérer la surcharge','Une majorité sur une aile peut laisser l’autre sans défense. Cherche un transfert qui réduit le déséquilibre.','Ramène vers l’autre moitié un pion d’une aile ayant au moins deux blancs de plus, sans offrir de prise.','Regarde les colonnes 5 et 6 en partant de la gauche.',c=>c.safe&&(col(c.i)<5)!==(col(c.j)<5)&&countWing(c.a,col(c.i)<5)-countWing(c.a,col(c.i)>=5)>=2)
unit('Viser la faiblesse','Deux menaces de prise contre des cibles différentes compliquent la défense. Calcule-les comme si les noirs passaient leur tour.','Crée une menace sur deux noirs distincts depuis la case d’arrivée, sans offrir de prise.','Le même pion doit pouvoir commencer deux prises majoritaires différentes.',c=>c.safe&&new Set(moves(c.b).filter(m=>src(m)===c.j&&m.t.length).map(m=>m.t[0])).size>1)
unit('Choisir son front','La case d’entrée au centre influence le reste du plan. Un appui diagonal sécurise la formation.','Entre sur 22, 23, 28 ou 29 avec un appui blanc adjacent et sans concéder de prise.','Vérifie les diagonales du nouveau pion central.',c=>c.safe&&center(c.j)&&!center(c.i)&&connection(c.b,c.j))
unit('Resserrer le jeu','Quand plusieurs échanges sont possibles, compare aussi le nombre de coups laissés à l’adversaire.','Réduis d’au moins un le nombre de coups noirs sans laisser de prise.','Compte les déplacements simples avant et après ton coup.',c=>c.safe&&quiet(moves(c.a,-1))&&mobility(c.a,-1)-c.R.length>=1)
unit('Rouvrir la position','Un pion encombrant peut empêcher plusieurs partenaires de bouger. Examine tes possibilités avant la réponse adverse.','Augmente tes déplacements simples d’au moins deux, sans laisser de prise à aucun camp.','Compare le nombre de directions libres des pions derrière celui qui avance.',c=>c.safe&&quiet(moves(c.b))&&mobility(c.b,1)>=mobility(c.a,1)+2)
unit('Préparer la combinaison','Force le défenseur à se déplacer pour achever une rafle. Observe la position après la reprise.','Provoque une seule prise noire d’un pion puis reprends au moins deux pièces sans exposer de blanc.','Commence par imaginer la dernière case de la rafle.',c=>c.f&&c.r.t.length===1&&c.f.t.length>=2&&!moves(c.final,-1)[0]?.t.length)
unit('Conserver l’initiative','Une promotion approche. Forcer les noirs à prendre ailleurs peut donner le temps de conclure.','Donne un pion avec réponse unique puis fais une dame avec un autre pion.','Le futur promu peut aussi passer en prenant.',c=>c.f&&c.r.t.length===1&&end(c.f)<=5&&src(c.f)!==c.j&&c.j>5)
unit('Adapter le plan','Prévois le pire scénario. Le même objectif doit rester accessible contre chaque défense.','Avance un pion en deuxième rangée sans concéder de prise. Ce pion doit pouvoir passer après chaque réponse noire.','Vérifie notamment les prises obligatoires ailleurs.',c=>c.safe&&row(c.j)===1&&c.R.every(r=>moves(play(c.b,r)).some(m=>src(m)===c.j&&end(m)<=5)))
unit('Développer les arrières','Dans l’ouverture, observe les espaces laissés par la première ligne. Un pion arrière peut venir renforcer le groupe.','Avance depuis la rangée 41–45 vers un point ayant deux voisins blancs ou plus, sans laisser de prise.','Regarde les cases libérées sur 36–40.',c=>c.safe&&row(c.i)===8&&connection(c.b,c.j)>=2,14)
unit('Ouverture centrale','Les premiers coups peuvent conduire à un contact rapide. Ici, garde la possibilité de manœuvrer au centre.','Place un pion sur 28 ou 29 avec au moins deux voisins blancs, sans offrir de prise.','Étudie les départs depuis 32, 33 ou 34.',c=>c.safe&&[28,29].includes(c.j)&&connection(c.b,c.j)>=2,12)
unit('Le choix du flanc','Les débuts de flanc contournent le centre. Distingue une avancée latérale d’un pion abandonné.','Atteins une colonne extérieure avec un voisin blanc, sans concéder de prise.','Cherche une arrivée sur 26 ou 25, ou plus loin sur la bande.',c=>c.safe&&border(c.j)&&connection(c.b,c.j),18)
unit('Le contact classique','Le face-à-face des pions 28 et 23 est un repère du jeu classique. Les appuis autour de ce contact comptent.','Complète un face-à-face blanc 28 et noir 23 sans offrir de prise.','Une case occupée derrière la cible empêche le saut.',c=>c.safe&&c.j===28&&c.b[23]===-1,32)
unit('Enchaîner le centre','Une tenaille encadre un pion avec deux obstacles. Les soutiens arrière empêchent ses sauts.','Bloque les deux sorties d’un noir intérieur jusque-là mobile, sans laisser de prise.','Évalue les deux diagonales avant du noir.',c=>c.safe&&pieces(c.b,-1).some(i=>!border(i)&&[-1,1].every(x=>c.b[step(i,1,x)]===1)&&[-1,1].some(x=>step(i,1,x)===c.j)))
unit('Le sacrifice positionnel','Un don peut créer une menace de promotion à court terme. Il faut encore vérifier la sécurité de la dame.','Force une seule prise d’un pion puis passe à dame sans reprise possible de cette dame.','Inspecte les diagonales autour de la case de promotion.',c=>c.f&&c.r.t.length===1&&c.j>5&&end(c.f)<=5&&moves(c.final,-1).every(m=>!m.t.includes(end(c.f))))
unit('Passer au milieu de jeu','Un échange vers l’intérieur aide à sortir d’une structure compacte sans perdre de matériel.','Force un échange un pour un avec reprise hors bande, à côté d’un allié.','Visualise les soutiens après les captures.',c=>c.f&&c.r.t.length===1&&c.f.t.length===1&&!border(end(c.f))&&connection(c.final,end(c.f)))
unit('Préparer la finale','Une simplification à matériel égal peut préserver une avance. Vérifie que le survivant est en sécurité.','Avec au plus six pions blancs et l’avantage numérique, force un échange égal sans reprise noire ensuite.','Vérifie les coups restants du défenseur.',c=>c.f&&pieces(c.a,1).length<=6&&pieces(c.a,1).length>pieces(c.a,-1).length&&c.r.t.length===c.f.t.length&&!moves(c.final,-1)[0]?.t.length)
unit('Détecter le tournant','Une avancée anodine peut laisser une rafle. Classe les possibilités selon le risque avant de choisir.','Une erreur coûterait au moins trois pièces. Joue sans laisser de prise.','Vérifie les sauts successifs après chaque départ.',c=>c.safe&&c.risk>=3)
unit('Convertir l’avantage','Quand le défenseur n’a plus qu’une réponse, calcule toute la suite. Pense à la victoire par blocage.','Impose une réponse unique puis gagne au coup suivant.','Le dernier noir peut être éliminé ou immobilisé.',c=>c.f&&!moves(c.final,-1).length)
function offer(a,ply){
 const M=moves(a)
 if(!quiet(M)||M.length<2||a.includes(2)||a.includes(-2)||used.has(a.join()))return
 const C=M.map(m=>{
 const b=play(a,m),R=moves(b,-1)
 return {a,m,i:src(m),j:end(m),b,R,safe:quiet(R),line:[m]}
 })
 const risk=Math.max(...C.map(c=>c.R[0]?.t.length||0))
 const cand=C.flatMap(c=>{
 c.risk=risk
 if(c.R.length!==1)return c
 const r=c.R[0],d=play(c.b,r)
 return [c,...moves(d).map(f=>({...c,r,f,line:[c.m,r,f],final:play(d,f)}))]
 })
 for(const u of mastery){
 if(ply>u.limit||u.items.length>=(u.t===8?6:5))continue
 const ok=cand.filter(u.f)
 if(!ok.length)continue
 const bad=C.filter(c=>!ok.some(g=>same(g.m.p,c.m.p)))
 if(!bad.length)continue
 const alt=bad.sort((x,y)=>(y.R[0]?.t.length||0)-(x.R[0]?.t.length||0))[0]
 const lines=[...new Map(ok.map(c=>c.line.map(m=>m.p)).map(l=>[JSON.stringify(l),l])).values()]
 const entry={a,lines,alt:alt.m.p,side:rnd(2)}
 if(u.t===8){
  // Les deux autres objectifs sont inaccessibles pour tous les coups légaux.
  const impossible=[
   ['Entrer sur 28 ou 29 sans donner de prise.',c=>[28,29].includes(c.j)&&!c.R[0]?.t.length],
   ['Passer à dame immédiatement sans donner de prise.',c=>c.j<=5&&!c.R[0]?.t.length],
   ['Atteindre le bord gauche sans laisser de prise.',c=>col(c.j)===0&&!c.R[0]?.t.length],
   ['Occuper 22 ou 23 avec deux voisins blancs sans donner de prise.',c=>[22,23].includes(c.j)&&connection(c.b,c.j)>=2&&!c.R[0]?.t.length],
   ['Fermer toutes les sorties des noirs en un coup.',c=>!c.R.length],
   ['Ne laisser aux noirs qu’un seul déplacement simple, sans prise.',c=>c.safe&&c.R.length===1],
   ['Forcer une prise noire d’exactement deux pièces.',c=>c.R[0]?.t.length===2],
   ['Déplacer un pion depuis la dernière rangée sans concéder de prise.',c=>row(c.i)===9&&!c.R[0]?.t.length],
   ['Atteindre la case 25 sans laisser de prise.',c=>c.j===25&&!c.R[0]?.t.length],
   ['Atteindre la case 26 sans laisser de prise.',c=>c.j===26&&!c.R[0]?.t.length]
  ].filter(([,test])=>!C.some(test)).map(([text])=>text)
  if(impossible.length<2)continue
  entry.plans=Array.from({length:2},()=>impossible.splice(rnd(impossible.length),1)[0])
  entry.answer=rnd(3)
  entry.plans.splice(entry.answer,0,u.goal)
 }
 u.items.push(entry)
 used.add(a.join());break
 }
}
for(let z=0;z<450;z++){
 let a=startBoard()
 for(let p=0;p<80;p++){
 if(p%2===0)offer(a,p)
 const M=moves(a,p%2?-1:1)
 if(!M.length)break
 a=play(a,M[rnd(M.length)])
 }
}
for(let z=0;z<50000&&mastery.some(u=>u.items.length<(u.t===8?6:5));z++){
 const a=position([],[])
 for(const s of [-1,1]){
 const n=1+rnd(7)
 for(let i=0;i<n;i++){
 let k;do k=1+rnd(45)+(s>0?5:0);while(a[k])
 a[k]=s
 }}
 offer(a,60)
}
if(mastery.some(u=>u.items.length!==(u.t===8?6:5)))throw Error('Banque incomplète')
require('fs').writeFileSync('mastery.js','const mastery='+JSON.stringify(mastery)+'\n')
