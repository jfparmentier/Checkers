// Exécuter avec rules.js et les données de la V1 (voir README).
let seed=7281
function rand(n){seed=seed*16807%2147483647;return seed%n}
function sample(w,b,W=0,B=0){
 const a=position([],[])
 for(const side of [1,-1]){
 for(let i=0;i<(side===1?w:b);i++){
 let j
 do j=1+rand(45)+(side===1?5:0);while(a[j])
 a[j]=side*(i<(side===1?W:B)?2:1)
 }}
 return a
}
const seen=new Set(lessons.flatMap(l=>l.items.map(e=>e.a.join())))
const units=[],sizes=[6,6,7,6,7]
const own=(a,s=1)=>squares.filter(i=>a[i]*s>0)
const dest=m=>m.p.at(-1),src=m=>m.p[0]
const edge=i=>[0,9].includes(col(i)),central=i=>[22,23,28,29].includes(i)
const near=i=>dirs.map(([y,x])=>step(i,y,x)).filter(Boolean)
const friends=(a,i)=>near(i).filter(j=>a[j]>0).length
const quiet=M=>M.length&&!M[0].t.length
const diagonal=i=>row(i)+col(i)===9
function unit(t,title,lesson,goal,hint,test){
 const size=sizes[t-3]+(t===4&&units.length<12||t===6&&units.length<30?1:t===7&&units.length>=44?-1:0)
 units.push({t,title,lesson,goal,hint,test,size,items:[]})
}
function board4(){return sample(5+rand(4),5+rand(4))}
function evaluate(a,M){
 return M.map(m=>{
 const b=play(a,m),i=src(m),j=dest(m),R=moves(b,-1),safe=!R[0]?.t.length
 return {a,m,b,i,j,R,safe,line:[m]}
 })
}
function make(u,a,candidates){
 if(u.items.length>=u.size||seen.has(a.join()))return
 const good=candidates.filter(u.test)
 if(!good.length)return
 const bad=candidates.filter(c=>!good.includes(c)&&!good.some(g=>same(g.m.p,c.m.p)))
 if(!bad.length||!bad.some(c=>!same(play(a,c.m),play(a,good[0].m))))return
 const alt=bad.find(c=>!same(play(a,c.m),play(a,good[0].m)))
 const lines=good.map(c=>c.line.map(m=>m.p))
 const item={a,lines,alt:alt.m.p,side:rand(2)}
 
 u.items.push(item);seen.add(a.join())
}
function fill(t,limit,gen,process){
 const pool=units.filter(u=>u.t===t)
 for(let z=0;z<limit;z++){
 const left=pool.filter(u=>u.items.length<u.size)
 if(!left.length)break
 const a=gen(z),M=moves(a)
 if(M.length<2)continue
 const C=process(a,M)
 if(!C?.length)continue
 for(const u of left){
 if(seen.has(a.join()))break
 make(u,a,C)
 }
 }
 console.log(t,pool.map(u=>u.items.length).join(','))
}
function shape(title,lesson,goal,hint,f){
 unit(3,title,lesson,goal+' Ne laisse aucune prise.',hint,c=>c.safe&&f(c))
}
shape('Occuper le centre','Au cœur du damier, un pion peut souvent changer d’aile. Ici, on vise les quatre cases centrales.','Entre sur 22, 23, 28 ou 29 depuis l’extérieur.','Active la numérotation avec le bouton #.',({i,j})=>!central(i)&&central(j))
shape('Quitter la bande','Sur la colonne extérieure, un pion ne dispose que d’une direction pour avancer.','Ramène un pion du bord vers l’intérieur.','Regarde les colonnes extrêmes.',({i})=>edge(i))
shape('Relier deux pions','Deux pions voisins en diagonale peuvent se soutenir en fermant la case nécessaire à une prise.','Rapproche un pion isolé d’un voisin blanc.','Le pion de départ ne doit avoir aucun voisin blanc.',({a,b,i,j})=>!friends(a,i)&&friends(b,j))
shape('Former une chaîne','Une chaîne réunit plusieurs pions sur la même diagonale. Surveille les cases vides à ses extrémités.','Place un pion à l’extrémité d’un alignement de trois blancs.','Prolonge deux pions déjà alignés.',({b,j})=>dirs.some(([y,x])=>b[step(j,y,x)]===1&&b[step(j,2*y,2*x)]===1))
shape('Construire une flèche','Deux pions en retrait peuvent soutenir une pointe et préparer un échange.','Construis un triangle en ajoutant un des deux soutiens.','Cherche une pointe et un premier soutien.',({b,j})=>[-1,1].some(x=>b[step(j,-1,x)]===1&&b[step(j,0,2*x)]===1))
shape('Combler un trou','Un trou entre deux pions d’une même rangée fragmente la défense.','Place un pion entre deux blancs de la même rangée.','Cherche deux pions séparés par une case jouable.',({b,j})=>b[step(j,0,-2)]===1&&b[step(j,0,2)]===1)
shape('Équilibrer les ailes','Sépare le damier en deux moitiés verticales. Un transfert peut réduire un déséquilibre.','Transfère un pion de l’aile la plus chargée à l’autre.','Observe les deux colonnes du milieu.',({a,i,j})=>(col(i)<5)!==(col(j)<5)&&own(a).filter(k=>(col(k)<5)===(col(i)<5)).length>own(a).length/2)
shape('Développer une réserve','Les pions de la rangée de départ protègent la promotion adverse. On peut en mobiliser un si d’autres restent en place.','Joue depuis la dernière rangée en y gardant un pion.','Observe les cases 46 à 50.',({i,b})=>i>=46&&b.slice(46).includes(1))
shape('Deux chemins possibles','Un pion mobile conserve le choix de son prochain déplacement. On raisonne ici avant la réponse adverse.','Avance vers une case avec deux diagonales avant libres.','Vérifie les deux voisines de la rangée supérieure.',({j,b})=>[-1,1].every(x=>step(j,-1,x)&&!b[step(j,-1,x)]))
shape('Créer un appui','Un pion avancé peut devenir fragile. Amène du renfort juste derrière lui.','Donne un premier soutien arrière à un autre pion blanc.','Repère un blanc sans voisin sur ses deux diagonales arrière.',({j,b,a})=>[-1,1].some(x=>{const k=step(j,-1,x);return b[k]===1&&[-1,1].every(dx=>a[step(k,1,dx)]!==1)}))
fill(3,12000,board4,(a,M)=>quiet(M)&&!own(a).some(i=>i<=10)&&evaluate(a,M))
function trade(title,lesson,goal,hint,f){
 unit(4,title,lesson,goal,hint,c=>c.final&&f(c))
}
trade('Un pour un','Provoque une prise unique, puis rends le matériel égal par une reprise.','Échange un pion contre un pion.','Cherche une case où les noirs devront sauter.',c=>c.r.t.length===1)
trade('Reprendre au centre','La case d’arrivée de la reprise donne son sens au pionnage.','Échange à égalité et termine sur 22, 23, 28 ou 29.','Remonte depuis une des quatre cases centrales.',c=>central(dest(c.f)))
trade('Éliminer un pion central','Un adversaire central peut limiter ton développement. Repère-le avant de calculer.','Échange à égalité et capture un noir initialement sur 22, 23, 28 ou 29.','Suis le pion central même s’il se déplace.',c=>c.f.t.some(i=>central(i===dest(c.r)?src(c.r):i)))
trade('Dégager la bande','Une reprise peut ramener un pion de bande dans le jeu.','Reprends depuis une colonne extérieure à égalité de matériel.','Identifie ton futur preneur au bord.',c=>edge(src(c.f)))
trade('Reprise en arrière','Un échange vers l’arrière permet de réorganiser la défense.','Échange à égalité et termine la reprise plus bas que son départ.','Prévois un saut vers le bas.',c=>dest(c.f)>src(c.f))
trade('Échanger deux pions','Il faut compter tous les sauts avant de décider si la simplification est équilibrée.','Donne deux pions et reprends exactement deux pièces.','Prépare les deux trajectoires de rafle.',c=>c.r.t.length===2)
trade('Reformer un groupe','Après les prises, vérifie que ton preneur reste relié à un autre blanc.','Échange à égalité et termine à côté d’un blanc en diagonale.','Visualise les pièces qui resteront sur le damier.',c=>friends(c.final,dest(c.f))>0)
trade('Simplifier en avantage','Un échange équilibré conserve ton avance numérique. Vérifie que le pion restant ne tombe pas aussitôt.','Avec plus de pions, échange à égalité sans laisser de prise.','Vérifie la sécurité après la reprise.',c=>own(c.a).length>own(c.a,-1).length&&!moves(c.final,-1)[0]?.t.length)
fill(4,24000,()=>sample(4+rand(4),3+rand(4)),(a,M)=>{
 if(!quiet(M)||own(a).some(i=>i<=10))return
 return evaluate(a,M).flatMap(c=>{
 if(c.R.length!==1||c.safe)return c
 const r=c.R[0],d=play(c.b,r),F=moves(d)
 if(F[0]?.t.length!==r.t.length)return c
 return F.map(f=>({...c,r,f,line:[c.m,r,f],final:play(d,f)}))
 })
})
const free=(a,i,s=-1)=>[-1,1].filter(x=>step(i,-s,x)&&!a[step(i,-s,x)]).length
const pinned=(a,s=-1)=>own(a,s).filter(i=>!free(a,i,s))
const trap=c=>quiet(c.R)&&c.R.every(r=>moves(play(c.b,r)).some(f=>f.t.includes(dest(r))))
function block(title,lesson,goal,hint,f){
 unit(5,title,lesson,goal+' Évite toute prise noire immédiate.',hint,c=>c.safe&&f(c))
}
block('L’opposition','Deux pions se font face à deux rangées de distance. Celui qui avance le premier risque de se livrer.','Crée une opposition dans laquelle toute avance noire permet de prendre le pion avancé.','Sur la même colonne, garde une rangée libre.',c=>c.b[step(c.j,-2,0)]===-1&&trap(c))
block('L’opposition de bande','Un pion sur la bande n’a qu’une seule direction pour avancer. Contrôle sa case de sortie.','Place-toi deux rangées sous un pion noir de bande et rends son avance capturable.','Cherche un adversaire sur une colonne extérieure.',c=>edge(c.j)&&c.b[step(c.j,-2,0)]===-1&&c.R.some(r=>src(r)===step(c.j,-2,0)&&moves(play(c.b,r))[0]?.t.includes(dest(r))))
block('Un temps de réserve','Quand une opposition est déjà en place, un mouvement ailleurs peut obliger le camp adverse à se livrer.','Joue un autre pion en conservant une opposition. Toute avance noire doit permettre de prendre le pion avancé.','Laisse en place le blanc situé deux rangées sous un noir.',c=>own(c.a).some(i=>i!==c.i&&c.a[step(i,-2,0)]===-1)&&trap(c))
block('Fermer la bande','Une pièce de bord peut être immobilisée si son unique sortie est occupée et que le saut est impossible.','Bloque directement un nouveau pion de bande.','Ferme sa diagonale et vérifie la case derrière ton pion.',({a,b,j})=>pinned(b).some(k=>edge(k)&&near(k).includes(j)&&free(a,k)))
block('Le verrou intérieur','Un pion situé à l’intérieur a deux directions possibles. Occupe sa dernière sortie.','Immobilise un nouveau pion intérieur en occupant sa dernière case avant.','Cherche un noir qui n’a déjà qu’une issue.',({a,b,j})=>pinned(b).some(k=>!edge(k)&&near(k).includes(j)&&free(a,k)))
block('Une pièce pour deux','Un pion peut contrôler les cases d’arrivée de deux adversaires.','Place un pion qui pourra prendre deux noirs différents selon leur avance.','Regarde les cases que les noirs peuvent atteindre.',({b,j,R})=>new Set(R.filter(r=>moves(play(b,r)).some(f=>src(f)===j&&f.t.includes(dest(r)))).map(src)).size>=2)
block('Réduire les choix','Compte les coups possibles et non le seul nombre de pions en mouvement.','Réduis les déplacements noirs à un seul coup.','Repère la case qui supprime une possibilité noire.',c=>quiet(moves(c.a,-1))&&moves(c.a,-1).length>1&&c.R.length===1)
block('Enchaîner une aile','Un groupe privé de cases d’avance doit attendre un dégagement. La pression peut alors se déplacer vers l’autre aile.','Immobilise tous les noirs d’une moitié verticale occupée par au moins deux noirs en bloquant une nouvelle sortie.','Cherche une aile où il ne reste qu’une issue.',({a,b})=>[true,false].some(left=>{const g=own(a,-1).filter(k=>(col(k)<5)===left);return g.length>=2&&g.some(k=>free(a,k))&&g.every(k=>!free(b,k))}))
block('Sortir du blocage','Quand deux blancs se gênent, déplacer celui de devant peut rendre un coup à celui de derrière.','Libère un autre pion blanc jusque-là sans déplacement simple.','Repère un blanc qui ne peut plus avancer.',({a,b,i})=>pinned(a,1).some(k=>k!==i&&free(b,k,1)))
block('Gagner par immobilisation','Un adversaire qui a encore des pièces mais aucun coup légal a perdu.','Laisse les noirs sans aucun coup légal.','Ferme la dernière sortie sans autoriser de saut.',c=>!c.R.length&&moves(c.a,-1).length)
fill(5,900000,z=>z%3===0?sample(11,4):z%2?sample(3+rand(4),1+rand(3)):sample(5+rand(5),4+rand(5)),(a,M)=>quiet(M)&&evaluate(a,M).filter(c=>c.j>5))
const crowned=c=>c.j<=5
const advanceSafe=c=>quiet(c.R)&&c.R.every(r=>moves(play(c.b,r)).some(f=>src(f)===c.j&&dest(f)<=5))
function race(title,lesson,goal,hint,f){
 unit(6,title,lesson,goal,hint,f)
}
race('La bonne trajectoire','Avant de choisir une case de promotion, regarde si la nouvelle dame serait reprise.','Passe à dame sans exposer ta nouvelle dame à une prise immédiate.','Inspecte les diagonales qui partent de la dernière rangée.',c=>crowned(c)&&c.R.every(r=>!r.t.includes(c.j)))
race('La voie libre','Un pion à une rangée du but menace de passer au prochain tour.','Avance en deuxième rangée avec deux cases de promotion libres et sans donner de prise.','Regarde les cases 7 à 10.',c=>c.safe&&row(c.j)===1&&free(c.b,c.j,1)===2)
race('La percée sur le côté','Un pion avancé sur une colonne extérieure ne peut pas être sauté sur cette colonne. Vérifie la sortie.','Atteins la bande en deuxième rangée, avec une sortie libre et sans offrir de prise.','Cherche la case 6.',c=>c.safe&&c.j===6&&free(c.b,c.j,1))
race('La course de vitesse','Compte le nombre de rangées qui restent à parcourir dans chaque sens, sans tenir compte des obstacles.','Donne aux blancs une avance stricte dans la course, sans prise noire possible.','Compare la distance minimale de chaque camp à la promotion.',c=>c.safe&&row(c.i)>=9-row(own(c.a,-1).at(-1))&&row(c.j)<9-row(own(c.a,-1).at(-1))&&row(own(c.a)[0])>=row(c.i))
race('Une menace imparable','Vérifie chaque réponse noire, y compris celles qui pourraient te forcer à prendre ailleurs.','Place un pion en deuxième rangée pour qu’il puisse passer après toute réponse noire sans concéder de prise.','Imagine à tour de rôle toutes les avances noires.',c=>row(c.j)===1&&advanceSafe(c))
race('Garder la dernière ligne','Déplacer un défenseur au mauvais moment ouvre une porte. Ne laisse ni prise ni promotion immédiate.','Conserve un barrage sans concéder de prise ni de promotion.','Cherche quelles cases doivent rester occupées sur ta dernière rangée.',c=>c.safe&&c.R.every(r=>dest(r)<46)&&own(c.a,-1).some(k=>k>=41))
race('La promotion par rafle','Un pion ne devient dame que si la dernière case de son trajet est sur la ligne de promotion.','Termine une prise sur la première rangée.','Compte tous les sauts avant de décider.',c=>c.m.t.length&&crowned(c))
race('Le sacrifice de percée','Une offre peut obliger un défenseur à s’écarter. Vérifie que le passage obtenu résiste à la reprise.','Donne un pion avec réponse unique, puis passe à dame sans qu’elle puisse être prise aussitôt.','Prépare ta promotion avant le sacrifice.',c=>c.promo)
fill(6,25000,()=>sample(3+rand(3),2+rand(4)),(a,M)=>evaluate(a,M).flatMap(c=>{
 if(c.R.length!==1||c.R[0].t.length!==1||c.m.t.length||crowned(c))return c
 const r=c.R[0],d=play(c.b,r),F=moves(d).filter(f=>dest(f)<=5&&moves(play(d,f),-1).every(q=>!q.t.includes(dest(f))))
 return F.length?F.map(f=>({...c,promo:true,line:[c.m,r,f]})):c
}))
function final(title,lesson,goal,hint,f){unit(7,title,lesson,goal,hint,f)}
const kings=(a,s)=>own(a,s).filter(i=>a[i]===2*s).length
const pawnEnd=c=>!c.a.includes(2)&&!c.a.includes(-2)
const won=c=>!c.R.length
final('Le duel de pions','À un contre un, si chaque avance du noir perd son dernier pion, le gain est forcé.','Force la perte du dernier pion noir à sa prochaine avance.','Cherche une opposition.',c=>pawnEnd(c)&&own(c.a).length===1&&own(c.a,-1).length===1&&trap(c))
final('Le dernier temps','Un second pion donne une liberté de manœuvre supplémentaire. Utilise-la pour obliger l’adversaire à jouer.','Laisse un seul coup au dernier noir et prends-le au tour suivant.','Vérifie les deux possibilités du défenseur.',c=>pawnEnd(c)&&own(c.a).length===2&&own(c.a,-1).length===1&&c.R.length===1&&c.mate&&c.line.at(-1).t.length)
final('La grande diagonale','La diagonale 46–5 traverse les dix rangées. Une dame y dispose d’une grande portée.','Rejoins la grande diagonale avec ta dame sans offrir de prise.','Cherche les cases entre 46 et 5.',c=>c.a[c.i]===2&&!diagonal(c.i)&&diagonal(c.j)&&c.safe)
final('Intercepter un coureur','Une dame peut surveiller de loin une case de passage. Elle doit pouvoir atterrir au-delà du pion.','Déplace ta dame pour que chaque avance du dernier pion permette de le capturer.','Contrôle ses cases d’arrivée à distance.',c=>c.a[c.i]===2&&own(c.a).length===1&&own(c.a,-1).length===1&&!c.a.includes(-2)&&trap(c))
final('Une dame contre plusieurs pions','Quand plusieurs rafles prennent autant de pièces, la sécurité de la case finale départage les choix.','Prends au moins deux pièces avec ta dame sans laisser de prise.','Compare les différentes cases d’arrêt.',c=>c.a[c.i]===2&&c.m.t.length>=2&&c.safe&&!c.a.includes(-2))
final('Piéger la dame adverse','Une dame peut être forcée à prendre. Laisse-lui une seule trajectoire et prépare la reprise.','Force la dame noire solitaire à prendre, puis capture-la.','Observe les cases où la dame devra s’arrêter.',c=>c.a.includes(-2)&&own(c.a,-1).length===1&&c.R[0]?.t.length&&c.mate&&c.line.at(-1).t.length)
final('Deux dames coordonnées','Une dame peut protéger sa partenaire en fermant la case juste derrière elle.','Place tes deux dames côte à côte en diagonale, sans concéder de prise.','Cherche un contact diagonal direct.',c=>kings(c.a,1)===2&&c.safe&&near(c.j).some(k=>c.b[k]===2))
final('Dame et pion','Rapprocher les deux pièces facilite leur soutien. Vérifie aussi les prises en arrière.','Place la dame blanche juste derrière le pion blanc en diagonale sans donner de prise.','La dame doit être une rangée plus bas.',c=>c.a[c.i]===2&&own(c.a).length===2&&c.safe&&[-1,1].some(x=>c.b[step(c.j,-1,x)]===1))
final('Choisir la bonne sortie','Après avoir pris un pion, une dame peut se retrouver sur la diagonale de la dame adverse.','Capture un pion avec ta dame et évite toute reprise par les noirs.','Prolonge la diagonale de la dame noire.',c=>c.a[c.i]===2&&c.a.includes(-2)&&c.m.t.length===1&&c.a[c.m.t[0]]===-1&&c.safe)
final('Sauver la nulle','Une dame contre une dame, la partie est nulle au plus tard après cinq coups de chaque camp si personne ne gagne. Ici, les noirs auront un dernier coup.','Préserve ta dame jusqu’à la nulle en évitant toute prise immédiate.','Ne laisse pas ta dame sur une diagonale attaquée avec une case libre derrière elle.',c=>c.a.includes(-2)&&c.a.includes(2)&&own(c.a).length===1&&own(c.a,-1).length===1&&quiet(c.R))
final('Le piège du bord','Au bord, une pièce peut bloquer la dernière sortie d’un pion sans se faire prendre.','Avec ta dame, immobilise le dernier pion noir sans le prendre.','Occupe son unique case d’avance.',c=>c.a[c.i]===2&&own(c.a,-1).length===1&&!c.a.includes(-2)&&!c.m.t.length&&won(c))
final('Gagner en deux coups','Commence par réduire les réponses adverses à une seule. Le deuxième coup doit mettre fin à la partie.','Force une seule réponse puis gagne par prise ou blocage.','Cherche une avance forcée ou une offre qui attire le défenseur.',c=>c.mate)
fill(7,45000,z=>{
 const [w,b,W,B]=[[1,1,0,0],[2,1,0,0],[1,1,1,0],[1,4,1,0],[3,1,2,1],[2,2,2,0],[2,2,1,0],[1,2,1,1],[1,1,1,1],[3,1,1,1]][z%10]
 return sample(w,b,W,B)
},(a,M)=>evaluate(a,M).flatMap(c=>{
 if(c.R.length!==1)return c
 const r=c.R[0],d=play(c.b,r),F=moves(d).filter(f=>!moves(play(d,f),-1).length)
 return F.length?F.map(f=>({...c,mate:true,line:[c.m,r,f]})):c
}))
// Exemples de construction de deux enchaînements, dans la leçon sur les ailes.
const wing=units[25]
wing.items.length=1
wing.title='Enchaînements et tenaille'
for(const [name,target,info] of [
 ['marchand de bois',[26,27,31,36],'Les pions 26 et 27 tiennent l’aile. Les soutiens 31 et 36 permettent de maintenir la pression sur le groupe noir autour de 22.'],
 ['tenaille',[27,28,31,33],'Les pions 27 et 28 ferment les deux sorties du pion 22. Les soutiens 31 et 33 empêchent les deux sauts.']
]){
 const before=wing.items.length
 for(const end of target){
 for(const dx of [-1,1]){
 const from=step(end,1,dx)
 if(!from||target.includes(from))continue
 for(let z=0;z<80&&wing.items.length<before+3;z++){
 const w=target.filter(i=>i!==end).concat(from,40+rand(11),34+rand(2))
 const b=[16,17,18,22,11,12,6,7,9+rand(2)]
 const a=position(w,b),M=moves(a)
 if(!quiet(M)||seen.has(a.join()))continue
 const C=evaluate(a,M)
 const good=C.filter(c=>c.safe&&target.every(i=>c.b[i]===1))
 const bad=C.filter(c=>!target.every(i=>c.b[i]===1))
 if(!bad.length||!good.length)continue
 wing.items.push({a,lines:good.map(c=>[c.m.p]),alt:bad[rand(bad.length)].m.p,side:rand(2),topic:name,lesson:info,goal:'Complète la formation « '+name+' » sur les cases '+target.join(', ')+' sans laisser de prise.',hint:'Repère la case absente parmi les quatre. Vérifie que le pion 22 ne peut pas sauter.'})
 seen.add(a.join())
 break
 }
 }}
}

for(const u of units){
 if(u.items.length!==u.size)throw Error(u.title+' '+u.items.length)
 if(u.t===6&&units.indexOf(u)!==35||u.t===7&&![37,41,47].includes(units.indexOf(u)))for(const e of u.items)e.lines=[...new Map(e.lines.map(L=>[L[0].join(),[L[0]]])).values()]
}
require('fs').writeFileSync('strategy.js','const advanced='+JSON.stringify(units,null,0)+'\n')
