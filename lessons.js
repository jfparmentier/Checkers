const levels=['Les fondamentaux','Le sens de l’observation','Les combinaisons tactiques']
const lessons=[
['move','Le déplacement des pions','Un pion avance d’une seule case en diagonale, toujours sur les cases foncées. Les blancs se déplacent vers le haut du damier.','Avance un pion blanc d’une case.','Cherche un pion qui a une case libre devant lui, en diagonale.'],
['take','La prise obligatoire','Pour prendre, saute par-dessus un adversaire et atterris juste derrière lui sur une case libre. Si une prise existe, tu dois la jouer.','Prends une pièce en avançant.','Repère un adversaire juste au-dessus d’un pion blanc.'],
['back','La prise en arrière','Un pion peut reculer lorsqu’il capture. Cherche aussi les prises derrière tes lignes.','Capture en reculant.','La case d’arrivée se situe deux rangées plus bas.'],
['chain','La rafle','Tant que le même pion peut continuer à capturer, il doit le faire. Les pièces prises restent sur place jusqu’à la fin du coup.','Réalise toute la rafle.','Clique sur chaque case d’arrivée dans l’ordre.'],
['major','La prise majoritaire','Si plusieurs rafles sont possibles, tu dois prendre le plus grand nombre de pièces. Une dame compte pour une pièce. À égalité, tu choisis.','Trouve la prise la plus longue.','Compare les suites possibles après le premier saut.'],
['crown','La promotion','Un pion qui termine son coup sur la dernière rangée devient une dame. La traverser pendant une rafle ne suffit pas.','Fais couronner un pion.','Vise une case numérotée de 1 à 5.'],
['king','La dame à longue portée','La dame se déplace dans les deux sens le long des diagonales libres. Elle peut sauter une pièce distante puis choisir une case libre derrière elle, en respectant la prise majoritaire.','Avec la dame, franchis au moins trois rangées au premier saut.','Repère la couronne et prolonge sa diagonale.'],
['win','Conclure la partie','Tu gagnes si ton adversaire n’a plus de pièce ou ne peut plus jouer. Une même position répétée trois fois avec le même joueur au trait donne la nulle.','Capture la dernière pièce noire.','Cherche la case libre derrière le dernier adversaire.'],
['safe','Les cases dangereuses','Avant de jouer, imagine ta pièce sur sa case d’arrivée. Vérifie aussi la case que tu libères.','Joue sans offrir de prise aux noirs.','Une case libre derrière ton pion peut permettre une prise.'],
['flee','Le pion menacé','Pour lire une menace, imagine que les noirs jouent en premier. Quelle pièce pourraient-ils sauter ?','Déplace le pion menacé sans concéder de prise.','Regarde les deux côtés de chaque pièce noire.'],
['guard','Protéger un voisin','Une prise nécessite une case libre derrière la cible. Un second pion peut fermer cette case.','Supprime toute prise sans bouger le pion menacé.','Place un autre pion sur la case d’arrivée de la prise adverse.'],
['avoid','Éviter la rafle','Même un petit déplacement peut ouvrir plusieurs sauts. Examine la position après la première prise adverse.','Évite toute prise, surtout une rafle.','Écarte les coups qui alignent des cibles devant des cases libres.'],
['stop','Fermer le passage','Surveille les pions noirs proches de ta dernière rangée. Une promotion peut changer la partie.','Empêche toute promotion immédiate sans donner de pièce.','Contrôle les cases 46 à 50 ou bloque l’accès à cette rangée.'],
['safeKing','Préserver sa dame','La portée de la dame permet de changer de secteur. Vérifie toutes les diagonales autour de la case choisie.','Déplace la dame sans laisser de prise.','Pense aussi aux prises arrière des pions noirs.'],
['swap','L’échange équilibré','Une prise peut être sans danger si tu reprends aussitôt. On appelle cet échange un pionnage.','Force une seule réponse noire prenant un pion, puis reprends exactement un pion.','Vérifie que les noirs n’ont qu’une seule manière de prendre.'],
['sac','Le sacrifice','Donner un pion peut obliger les noirs à former une chaîne de cibles. Compte le bilan après la reprise.','Donne un pion pour prendre deux pièces.','Cherche deux prises reliées par une case libre.'],
['pull','L’attraction','Attire une pièce noire sur la trajectoire de ta future rafle.','Sacrifie un pion puis inclus la pièce qui vient de prendre dans ta rafle.','Visualise la case où les noirs vont atterrir.'],
['reverse','Le retour en arrière','Prévois un changement de direction ou un départ en arrière.','Donne un pion et gagne du matériel avec au moins un saut en arrière.','Cherche une arrivée plus basse que la case de départ d’un saut.'],
['turn','Le changement de direction','Une rafle peut zigzaguer entre les diagonales. Repère le virage avant de donner ton pion.','Donne un pion puis change de sens horizontal au deuxième saut pour gagner du matériel.','Après un saut à gauche, cherche à droite, ou inversement.'],
['clear','Libérer une case','Une pièce noire occupe parfois la case indispensable à ta rafle. Force-la à quitter cette case.','Donne un pion puis passe par la case de départ de la pièce noire déplacée en gagnant du matériel.','Imagine la case que la prise noire laissera vide.'],
['divert','La diversion','Éloigne un défenseur pour attaquer ailleurs.','Donne un pion et prends plusieurs pièces en épargnant celle qui vient de jouer.','Cherche une rafle indépendante de la pièce attirée.'],
['edge','Attirer au bord','Un bord limite les directions disponibles. Utilise-le pour fixer la réponse adverse.','Donne un pion, attire la pièce noire sur un bord et gagne du matériel.','Vise une arrivée noire sur un côté ou sur sa rangée de promotion.'],
['wait','Le temps de repos','Si les noirs ont déjà une prise, tu disposes parfois d’un coup pour préparer ta rafle.','Déplace un pion, laisse les noirs en prendre un autre et gagne du matériel.','Ne déplace pas la cible des noirs.'],
['prepare','Préparer le preneur','Place ton futur preneur pendant que les noirs sont occupés par une prise.','Déplace un pion puis réalise une rafle avec ce même pion après la perte d’un autre.','Remonte la rafle envisagée jusqu’à sa case de départ.'],
['triple','La grande rafle','Visualise trois cases d’arrivée avant de déclencher la combinaison.','Sacrifie un pion pour prendre au moins trois pièces.','Cherche le dernier saut puis remonte la chaîne.'],
['break','La percée','Une rafle peut conjuguer gain de matériel et promotion.','Sacrifie un pion et termine ta rafle en dame.','Remonte depuis les cases 1 à 5.'],
['hunt','La chasse à la dame','Une dame adverse peut être prise comme un pion. Attention à sa portée quand tu prépares ton offre.','Donne un pion et capture une dame noire déjà présente avec au moins une autre pièce.','Repère la couronne noire sur la trajectoire finale.'],
['sweep','La rafle de dame','Choisis avec soin les cases d’arrêt entre les prises de ta dame.','Concède une pièce puis prends plusieurs pièces avec ta dame.','Prolonge les diagonales au-delà de chaque cible.'],
['gift','Le sacrifice multiple','Calcule le bilan complet avant de donner plusieurs pions.','Fais prendre au moins deux pions en une rafle et reprends davantage.','Cherche une réponse noire qui regroupe tes cibles.'],
['double','Deux sacrifices successifs','Deux offres séparées peuvent construire une rafle plus longue.','Donne un pion à chaque tour pendant deux tours, puis prends au moins trois pièces.','Prévois les deux arrivées noires avant de commencer.'],
['finish','Le coup décisif','Pour finir en une rafle, toutes les pièces adverses doivent se trouver sur un chemin de prises.','Sacrifie un pion puis élimine toutes les pièces noires.','Repère la pièce qui manque à la chaîne.']
]
lessons.forEach((l,i)=>{
 l.level=i<8?0:i<15?1:2
 l.size=i<8?5:i<15?(i===14?8:7):i%2?8:7
 l.items=banks[l[0]].slice(0,l.size)
 if(i===14)for(const e of l.items){
 e.lines=e.lines.flatMap(([p])=>{
 const b=play(e.a,moves(e.a).find(m=>same(p,m.p))),r=moves(b,-1)[0]
 return moves(play(b,r)).map(m=>[p,r.p,m.p])
 })
 }
})
