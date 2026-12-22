// One row per lesson, in course order: title | principle | objective | hint
const englishLessons=`
Moving a man|A man moves one square diagonally forward on the dark squares. White moves up the board.|Move a white man forward one square.|Look for an empty square diagonally ahead of a white man.
Compulsory captures|Jump over an opposing piece to the empty square immediately beyond it. If a capture is available, you must take it.|Capture a piece moving forward.|Look for a black piece diagonally above a white man.
Capturing backwards|A man may move backwards to capture. Check behind your lines too.|Capture backwards.|Land two rows lower.
Multiple captures|If the same piece can capture again, it must do so. Captured pieces stay on the board until the move ends.|Complete the entire capture sequence.|Select each landing square in order.
Maximum capture|Take the greatest possible number of pieces. A king counts as one piece. If several routes tie, you may choose any of them.|Find a route that captures the most pieces.|Compare continuations after the first jump.
Promotion|A man becomes a king if it ends its move on the far row. Passing through that row during a capture is not enough.|Promote a man.|Aim for squares 1 to 5.
Flying kings|Kings move any distance along clear diagonals in either direction. They can jump a distant piece and land on any free square beyond it, subject to the maximum capture rule.|Move your king at least three rows on its first jump.|Find the crown and follow its diagonal.
Finishing the game|You win when your opponent has no pieces or no legal move. The same position occurring three times with the same side to move is a draw.|Capture the last black piece.|Find the free square beyond it.
Dangerous squares|Picture your piece on its destination. Check the square it leaves behind as well.|Give Black no capture.|An empty square behind your man may enable a jump.
The threatened man|Imagine Black moves first. Which man could Black jump over?|Move the threatened man without allowing a capture.|Check both sides of each black piece.
Protecting a neighbour|A capture needs a free landing square. Another man can close it.|Prevent all captures without moving the threatened man.|Move a different man onto the landing square.
Avoiding a multiple capture|A small move can open a chain of jumps. Picture the board after the first capture.|Avoid all captures, especially multiple jumps.|Avoid lining up targets with empty squares behind them.
Closing the route|Watch black men near your back row. Promotion can change the game.|Prevent immediate promotion without offering a piece.|Guard squares 46 to 50 or block access to that row.
Keeping your king safe|A king can quickly switch wings. Check every diagonal around its destination.|Move the king without allowing a capture.|Remember that men can capture backwards.
An even exchange|Allowing a capture can be safe if you can recapture immediately. This is an exchange.|Force a single black reply taking one man, then take exactly one man back.|Make sure Black has only one way to capture.
The sacrifice|Offering one man can force Black to form a chain of targets. Count the pieces after the recapture.|Give up one man to take two pieces.|Look for two captures linked by an empty square.
Attraction|Draw a black piece into the path of a multiple capture.|Sacrifice one man, then include the piece that moved in your multiple capture.|Picture where Black will land.
Jumping back|Plan a change of direction or start your capture backwards.|Give up one man and gain material with at least one backward jump.|Look for a jump ending lower than it started.
Changing direction|A multiple capture can zigzag across diagonals. Find the turn before offering a man.|Give up one man and reverse horizontal direction on the second jump to gain material.|After jumping left, look right, or vice versa.
Clearing a square|A black piece may occupy a landing square you need. Force it to move.|Give up one man and land on the square Black vacated during a profitable capture sequence.|Picture the empty square left by the black capture.
Diversion|Draw a defender away and attack elsewhere.|Offer one man and take several pieces without taking the piece that just moved.|Find a sequence away from the piece you lured out.
Drawing a piece to the edge|The edge limits movement. Use it to force a particular reply.|Give up one man, draw a black piece to the edge and gain material.|Look for a landing square on the outer rows or columns.
A free tempo|When Black already has a capture, you may have time to prepare a multiple jump.|Move one man, let Black take another and gain material.|Leave the target in place.
Preparing the capturing piece|Position your future attacker while Black is committed to a capture.|Move a man and use it to capture several pieces after another man is lost.|Trace the capture route back to its starting square.
The long combination|Visualise three landing squares before starting the combination.|Sacrifice one man to take at least three pieces.|Find the last jump and work backwards.
Breaking through|A capture sequence can win material and earn promotion.|Sacrifice one man and finish your multiple capture as a king.|Trace a path back from squares 1 to 5.
Hunting a king|You can capture a king just like a man. Allow for its long reach when preparing your offer.|Give up one man and take an existing black king along with at least one other piece.|Find the black crown on the final route.
Multiple captures with a king|Choose your landing squares carefully between jumps.|Give up one piece and capture several with your king.|Follow the diagonal beyond each target.
A multiple sacrifice|Count the full exchange before giving up several men.|Let Black take at least two men in one move, then take more in return.|Find a black reply that brings your targets together.
Two sacrifices in succession|Two separate offers can set up a longer capture sequence.|Give up one man on each of two turns, then take at least three pieces.|Predict both black landing squares before starting.
The decisive move|To finish in a single sequence, every opposing piece must lie on the capture route.|Sacrifice one man and clear all the black pieces.|Identify the missing link in the chain.
Occupying the centre|A central man can often switch wings. Focus on the four central squares.|Enter 22, 23, 28 or 29 from outside the centre. Allow no capture.|Use # to display square numbers.
Leaving the edge|A man on the outer column has only one forward direction.|Bring a man in from the edge without allowing a capture.|Check the two outer columns.
Connecting two men|Diagonal neighbours can protect one another by occupying potential landing squares.|Connect an isolated man to a white neighbour without allowing a capture.|Start with a man that has no white neighbour.
Building a chain|A chain links several men along one diagonal. Watch the empty squares at both ends.|Complete a diagonal line of three white men at one end. Allow no capture.|Extend an existing pair.
Building an arrow|Two men behind a spearhead support it and can prepare an exchange.|Complete a triangle by adding a supporting man. Allow no capture.|Find the point and one supporting man.
Filling a gap|A gap between two men on the same row can split your defence.|Move between two white men on the same row without allowing a capture.|Find two men separated by one playable square.
Balancing the wings|Divide the board into left and right halves. Transferring a man can improve the balance.|Move from the more crowded wing to the other without allowing a capture.|Look at the two central columns.
Developing a reserve|Back-row men guard against promotion. You can move one if another remains.|Move a back-row man, keep one there and allow no capture.|Look at squares 46 to 50.
Two ways forward|A mobile man has a choice of next moves. Assess the position before Black replies.|Advance to a square with both forward diagonals free. Allow no capture.|Check both neighbours in the row above.
Providing support|An advanced man can become vulnerable. Bring another man up behind it.|Give a white man its first rear support without allowing a capture.|Look for a white man with no friendly neighbour diagonally behind it.
One for one|Force a single capture and restore material equality by recapturing.|Exchange one man for one.|Look for a square where Black must jump.
Recapturing in the centre|The final landing square determines the positional value of an exchange.|Make an even exchange ending on 22, 23, 28 or 29.|Work back from one of the four central squares.
Removing a central man|An opposing central man may restrict development. Identify it before calculating.|Exchange evenly and take a black man originally on 22, 23, 28 or 29.|Track the central man even if it moves.
Freeing the edge|A recapture can bring an edge man back into play.|Recapture from an outer column in an even exchange.|Find the future capturing man on the edge.
Recapturing backwards|A backward exchange can reorganise your defence.|Exchange evenly and end the recapture lower than it started.|Plan a downward jump.
Trading two men|Count every jump before deciding whether the trade is even.|Give up two men and take exactly two pieces.|Plan both capture routes.
Regrouping|Check that the piece making the final capture stays connected to another white piece.|Exchange evenly and finish diagonally adjacent to a white piece.|Picture the pieces left after the exchange.
Simplifying when ahead|An even exchange preserves a numerical lead. Check that the remaining man is safe.|With more men, exchange evenly without allowing a further capture.|Check safety after the recapture.
Opposition|Two men face each other two rows apart. The first to advance may be lost.|Create opposition so that any advancing black man can be captured. Allow no immediate capture.|Leave one row between two men in the same column.
Opposition on the edge|An edge man can advance in only one direction. Control its exit.|Stand two rows below a black edge man so you can take it if it advances. Allow no immediate capture.|Find a black man on an outer column.
A reserve tempo|When opposition is in place, a move elsewhere may force your opponent to give up a man.|Move a different man, keeping the opposition. Every advancing black man must be capturable. Allow no immediate capture.|Leave the white man two rows below a black man in place.
Closing the edge|You can immobilise an edge piece by occupying its only exit and preventing a jump.|Directly block a previously mobile edge man. Allow no immediate capture.|Close its diagonal and check the square behind your man.
An interior blockade|An interior man has two forward directions. Occupy its last exit.|Block a previously mobile interior man by occupying its last forward square. Allow no immediate capture.|Find a black man with only one exit.
One man against two|One man can control the landing squares of two opponents.|Place a man so it can take either of two black men depending on which advances. Allow no immediate capture.|Look at the squares Black can reach.
Limiting the options|Count possible moves as well as mobile pieces.|Reduce Black’s options to one quiet move. Allow no immediate capture.|Find the square that removes a black option.
Locks and pincers|A group without room to advance must wait for relief. You can then shift pressure to the other wing.|Close a new exit to immobilise every black man in one vertical half containing at least two of them. Allow no immediate capture.|Find a wing with only one exit left.
Escaping a blockade|When two men obstruct each other, moving the front man can free the one behind.|Free another white man that had no quiet move. Allow no immediate capture.|Find a white man that cannot advance.
Winning by blockade|A player with pieces but no legal move loses.|Leave Black with no legal move and no immediate capture.|Close the last exit without permitting a jump.
Choosing the route|Check whether a newly crowned king can be taken immediately.|Promote a man without exposing the new king to immediate capture.|Check the diagonals from the promotion row.
A clear path|A man one row from the goal threatens to promote on the next turn.|Reach the second row with two free promotion squares and no capture for Black.|Look at squares 7 to 10.
Breaking through on the wing|A man on an outer column cannot be jumped there. Check its way out.|Reach the edge on the second row with a free exit and no capture for Black.|Look for square 6.
The race to promotion|Count the rows remaining for each side, ignoring obstacles.|Put White strictly ahead in the race without allowing a capture.|Compare the shortest distance to promotion for each side.
An unstoppable threat|Check every black reply, including moves that may force a capture elsewhere.|Reach the second row with a man that can promote after every black reply. Allow no capture.|Consider each black advance in turn.
Guarding the back row|Moving a defender too soon may open a route. Prevent both a capture and immediate promotion.|Maintain a barrier without allowing a capture or promotion.|Which back-row squares need to stay occupied?
Promotion by capture|A man becomes a king only if its final landing square is on the promotion row.|End a capture on the top row.|Count all the jumps before deciding.
A breakthrough sacrifice|An offer may force a defender aside. Check that your new king survives.|Offer one man with a single forced reply, then promote safely.|Plan your promotion before the sacrifice.
A duel of men|In a one-on-one ending, if every black advance loses the last man, the win is forced.|Force Black to lose the last man on its next advance.|Look for opposition.
The last tempo|A second man gives you extra freedom. Use it to force your opponent to move.|Leave the last black man one move, then take it next turn.|Check both options for the defender.
The long diagonal|The 46–5 diagonal crosses all ten rows and gives a king great reach.|Bring your king onto the long diagonal without allowing a capture.|Look between 46 and 5.
Stopping a runner|A king can cover a distant square if it has room to land beyond the man.|Move the king so you can capture the last man after any advance.|Cover its landing squares from a distance.
One king against several men|When captures tie in length, the safety of the final square can decide which is best.|Take at least two pieces with your king without allowing a capture.|Compare the possible stopping squares.
Trapping a king|A king can be forced to capture. Leave it one route and prepare to take it.|Force the lone black king to capture, then take it.|Look where the king must stop.
Coordinating two kings|A king can protect its partner by closing the square directly behind it.|Put your kings diagonally adjacent without allowing a capture.|Look for direct diagonal contact.
King and man|Keeping the pieces close helps them support each other. Watch for backward captures.|Place the white king diagonally behind the white man without allowing a capture.|The king must be one row lower.
Choosing a safe exit|After taking a man, a king may land on the opposing king’s diagonal.|Take a man with your king and prevent a recapture.|Extend the black king’s diagonal.
Saving the draw|With one king each, the game is drawn after at most five moves per side if neither wins. Black has one move left here.|Keep your king safe for the draw by preventing an immediate capture.|Avoid an attacked diagonal with a free square behind your king.
The edge trap|A king can block an edge man’s last exit without being captured.|Immobilise the last black man with your king without taking it.|Occupy its only forward square.
Winning in two moves|Limit your opponent to a single reply. Your second move must finish the game.|Force one reply and win by capture or blockade.|Look for a forced advance or a sacrifice that draws out the defender.
Assessing material|Count the pieces first, then check the nearest threat. A multiple capture can erase a lead.|With a material lead, avoid all captures by Black and finish next to a white piece diagonally.|Look for a supported square and check the one you vacate.
Counting tempi|Measure development by adding the rows travelled from the back rank. Compare both wings.|Advance on the less developed wing without allowing a capture. Compare total rows travelled, not piece counts.|A white man on 46–50 counts as zero, one on 41–45 counts as one.
Spotting an overloaded wing|A majority on one wing may leave the other undefended. Look for a balancing transfer.|Transfer a man across the board’s midline from a wing with at least two more white men. Allow no capture.|Look at columns 5 and 6 from the left.
Attacking a weakness|Two threats against different targets complicate defence. Imagine Black could pass.|Threaten two different black men from the landing square without allowing a capture.|The same man must be able to start two maximum captures against different targets.
Choosing a front|Your entry square in the centre shapes your plan. Diagonal support strengthens the formation.|Enter 22, 23, 28 or 29 next to another white piece without allowing a capture.|Check the new central man’s diagonals.
Restricting play|Compare how many moves each option leaves your opponent.|Remove at least one black move without allowing a capture.|Count quiet moves before and after.
Opening up the position|One man can obstruct several others. Assess your options before Black replies.|Gain at least two quiet moves without giving either side a capture.|Compare the free directions behind the man you move.
Setting up a combination|Force a defender to move and set up a multiple capture. Examine the result.|Force a single black capture of one man, then take at least two pieces without exposing a white piece.|Picture the last landing square first.
Keeping the initiative|When promotion is close, a forced capture elsewhere may buy time to finish.|Offer a man with one forced reply, then promote a different man.|The future king could promote by capturing.
Adapting the plan|Consider the worst case. The goal must remain possible against every defence.|Advance to the second row without allowing a capture. That man must be able to promote after every reply.|Watch for compulsory captures elsewhere.
Developing the rear ranks|Look for gaps left by the front line. A man from behind can reinforce the group.|Move from 41–45 to a square with at least two white neighbours without allowing a capture.|Look at openings on 36–40.
Central opening|Early moves can bring rapid contact. Keep room to manoeuvre in the centre.|Place a man on 28 or 29 with at least two white neighbours and no capture for Black.|Consider moves from 32, 33 or 34.
Playing the flank|Flank openings go around the centre. Avoid leaving an advanced man isolated.|Reach an outer column with a white neighbour and no capture for Black.|Look at 26, 25 or further along the edge.
Classical contact|White on 28 facing Black on 23 is a hallmark of classical play. The surrounding support matters.|Complete the 28–23 confrontation with White on 28 and no capture for Black.|An occupied square behind the target prevents a jump.
Locking the centre|A pincer surrounds a man with two obstacles. Rear support prevents it from jumping.|Close both exits of a previously mobile interior black man without allowing a capture.|Check both forward diagonals of the black man.
The positional sacrifice|An offer can create an immediate promotion threat. Check that the new king is safe.|Force a single capture of one man, then promote without exposing the new king to recapture.|Inspect diagonals around the promotion square.
Entering the middlegame|Trading inwards can loosen a compact formation without losing material.|Force a one-for-one exchange and recapture away from the edge next to an ally.|Picture the remaining support.
Preparing the endgame|Simplifying can preserve a lead. Check that the remaining pieces are safe.|With at most six white men and a numerical lead, force an even exchange without a further black capture.|Check the defender’s remaining moves.
Spotting the turning point|An innocent advance may allow a multiple capture. Rank your options by risk.|One mistake would lose at least three pieces. Play without allowing a capture.|Check for successive jumps after each move.
Converting an advantage|When the defender has only one reply, calculate the full line. A blockade can win too.|Force a single reply and win next turn.|Take or immobilise the last black piece.
`.trim().split('\n').map(line=>line.split('|'))

const englishStudies=[
['A breakthrough sacrifice',{
0:'Follow the diagonal to square 3. In the middlegame White will give up three men to crown a king there.',
3:'White holds 27 and 28. Find two men supporting this pair.',
8:'The advance to 30 forces a capture. What happens if the black man on 25 advances next?',
21:'The second jump takes White to 15, ready to exploit an advance to 20.',
42:'Key moment. White will sacrifice three men. Watch the roles of the men on 38 and 32.',
44:'Black has reached 39. The move 38–33 will force that man back to 28.',
46:'The route is clear. Find three jumps from 32 before continuing.',
47:'Three jumps and promotion. But the new king must capture and will remain vulnerable.',
50:'The king is gone. Moving the man on 37 will put the black man on 27 within reach.',
79:'Another promotion on 3. This time the king will remove the last defenders.',
83:'The white king finishes on 12. Compare this promotion with the one on move 47 of the replay.'}],
['Breaking through on the wing',{
0:'Track the black man that will reach 36, then 41 and 47. Control of this wing will decide the game.',
3:'Both sides are drawn to the centre. Watch Black advance towards 26 as well.',
16:'Before capturing, find the two jump routes in the centre and on the wing.',
20:'The exchanges have brought a black man to 27. Keep an eye on 31 and 32.',
39:'The advance 36–31 gives Black a chance to move closer to promotion from 27.',
44:'The man on 41 threatens to promote. White starts a race on the opposite wing.',
48:'The king on 47 waits for the diagonals to open. Find the pieces still blocking its path.',
55:'After White’s capture, calculate the black king’s route before continuing.',
56:'The king took three pieces. White’s next move offers it a second multiple capture.',
58:'Six captures in two turns. White cannot win the race.',
72:'The last white man has no legal move. Black wins by blockade.'}],
['Trading to break through',{
0:'Count the pieces after each exchange. A free square in front of one man will prove decisive in the endgame.',
5:'White has reinforced 28. Black’s next move triggers several exchanges.',
13:'The centre has emptied. Why does the recapture on 34 still allow a trade on the edge?',
30:'The black man on 21 allows two jumps. Find the reply from 2.',
38:'Black occupies 13 after the captures. White resumes development.',
54:'Black’s man on 27 faces a multiple capture. Find the landing squares from 31.',
59:'White’s man on 20 is a candidate for promotion. The black man on 5 still matters.',
71:'By advancing to 23, White threatens both wings. Watch Black’s reaction.',
77:'The man on 15 waits for the last defender on this wing to advance.',
79:'White has a king, yet a man will make the final capture.',
81:'The edge man finishes the game. A king has no priority when captures are equal in length.'}]
]

const englishUI=`
Damier · Apprendre les dames|Damier · Learn international draughts
Parcours|Course
Entraînement|Practice
Réviser|Review
Jouer|Play
Progression|Progress
Réglages|Settings
Parties et analyse|Games and analysis
Ma leçon|My lesson
Leçon précédente|Previous lesson
Leçon suivante|Next lesson
Annuler le coup|Undo move
Recommencer|Restart
Numéros des cases|Square numbers
Damier de jeu|Draughts board
Stockage indisponible. Exporte ta progression depuis les réglages avant de fermer.|Storage unavailable. Export your progress in Settings before closing.
Les fondamentaux|The basics
Le sens de l’observation|Reading the board
Les combinaisons tactiques|Tactical combinations
Construire une position|Building a position
L’art de l’échange|The art of exchanging
Le blocage|Blockades
Le passage à dame|Promotion
Les fins de partie|Endgames
Élaborer un plan|Making a plan
Perfectionnement|Advanced play
Règles|Rules
Observation|Observation
Tactique|Tactics
Jeu positionnel|Positional play
Échanges|Exchanges
Blocages|Blockades
Passage à dame|Promotion
Finales|Endgames
Plan stratégique|Strategic planning
Niveau|Level
Leçon|Lesson
sur|of
Exemple terminé|Example complete
Exemple de la leçon|Worked example
Démonstration terminée|Demonstration complete
Bien joué !|Well played!
À revoir|Try again
Observe la suite|Watch what happens
Termine la suite|Finish the sequence
À toi de reprendre !|Your turn to recapture!
Prépare le deuxième sacrifice.|Prepare the second sacrifice.
Force une seule réponse possible à chaque tour des noirs.|Leave Black just one possible reply on each turn.
Sélectionne un pion blanc, puis sa case de destination.|Select a white man, then its destination.
Sélectionne une pièce blanche et joue sur les cases marquées.|Select a white piece and move to a highlighted square.
Évaluation|Test
Révision|Review
à faire|remaining
La leçon|Lesson
Voir la démonstration|Watch demonstration
Comparer deux coups|Compare two moves
Exercice|Exercise
Acquis|Solved
Avec aide|With help
Retour à l’exercice|Back to exercise
Rejouer|Replay
Résultats|Results
Continuer|Continue
Bilan|Summary
Réessayer|Try again
Indice|Hint
Solution|Solution
Parties commentées|Annotated games
Explorer la position initiale|Explore the starting position
Premier essai sans aide|First attempt without help
Quitter le test|Exit test
Case|Square
pion blanc|white man
pion noir|black man
dame blanche|white king
dame noire|black king
libre|empty
Coup en cours…|Moving…
Exercice terminé|Exercise complete
Coup à revoir|Review your move
Aux blancs de jouer|White to move
Commence par la case|Start on square
Joue les cases|Play these squares
Choisis d’abord un des trois plans.|Choose one of the three plans first.
Prise obligatoire. Choisis la rafle qui capture le plus de pièces.|You must capture. Choose the route taking the most pieces.
Choisis une case marquée en jaune.|Choose a square marked in yellow.
Sélectionne une pièce blanche qui peut jouer.|Select a white piece that can move.
Continue la rafle avec la même pièce.|Keep jumping with the same piece.
Observe le coup des blancs|Watch White’s move
Coup blanc|White plays
Ce coup est légal, mais l’objectif reste à atteindre.|That move is legal, but it does not meet the goal.
Après|After
les noirs jouent|Black plays
et prennent|and takes
pièce(s)|piece(s)
et passent à dame|and promotes
À toi de retrouver le même principe sur le damier.|Now apply the same principle yourself.
Rejoue maintenant la position sans la solution.|Now try the position without the solution.
Ton pion a avancé en diagonale sur une case libre.|Your man advanced diagonally to an empty square.
Tu as pris|You took
Objectif atteint.|Goal achieved.
Réponse forcée des noirs|Black’s forced reply
Les noirs viennent de jouer|Black just played
Reprends autant de pièces que tu en as perdu.|Take back as many pieces as you lost.
Suite des blancs|White continues
Fermer|Close
Mon parcours|My course
Résultat|Score
Tu peux poursuivre le parcours.|You are ready to move on.
Revois ces notions avant de refaire le test.|Review these topics before trying again.
Revoir|Review
Bilan de la leçon|Lesson summary
Évaluation du niveau|Level test
exercices réussis sur|exercises solved out of
exercices réussis|exercises solved
dont|including
sans aide|without help
Compléter la leçon|Finish the lesson
Voir ma progression|View my progress
Choisis un niveau pour jouer une position au hasard.|Choose a level to practise a random position.
exercices|exercises
Revoir mes difficultés|Review difficult exercises
Les exercices manqués ou réussis avec aide apparaîtront ici.|Exercises you missed or solved with help will appear here.
Évaluations|Tests
5 leçons tirées au sort, sans indice. Vise au moins 4 réussites au premier essai. Les tests sont indépendants du parcours.|Five random lessons, without hints. Aim for at least four correct first attempts. Tests are separate from course progress.
Tester|Take test
Numéroter les cases de 1 à 50|Number the squares from 1 to 50
Sauvegarde locale|Local backup
La progression reste dans ce navigateur. Les parties et les leçons sont incluses. Exporte une copie avant de déplacer le dossier ou de changer de navigateur.|Your progress stays in this browser, including games and lessons. Export a copy before moving the folder or switching browsers.
Exporter|Export
Importer|Import
Recommencer le parcours|Start over
Tes parties et tes réglages seront conservés.|Your games and settings will be kept.
Effacer ma progression|Reset my progress
Effacer ta progression ?|Reset your progress?
Les résultats des exercices et des évaluations, les statistiques et le calendrier de révision seront supprimés pour les 10 niveaux.|This will delete exercise results, test scores, statistics and the review schedule for all 10 levels.
Tu reprendras à la première leçon.|You will start again at the first lesson.
Pour pouvoir revenir en arrière, exporte une copie avant de confirmer.|Export a copy before confirming if you want to restore your progress later.
Exporter une copie|Export a copy
Annuler|Cancel
Confirmer l’effacement|Confirm reset
Progression effacée|Progress reset
Stockage indisponible|Storage unavailable
Le parcours repart de la première leçon.|The course starts again at the first lesson.
La remise à zéro vaut uniquement pour cette session. Le navigateur n’a pas pu enregistrer la modification.|The reset only applies to this session. Your browser could not save the change.
Tes parties et tes réglages sont conservés.|Your games and settings have been kept.
Retour au damier|Back to board
Commencer la première leçon|Start the first lesson
Remplacer la progression actuelle par cette sauvegarde ?|Replace your current progress and games with this backup?
Sauvegarde invalide.|Invalid backup.
Révisions|Reviews
Après une réussite autonome, retrouve l’exercice dans 1, 3, 7, 14 puis 30 jours. Une erreur le remet à l’ordre du jour. Avec un indice, il revient demain.|Solve an exercise unaided to review it after 1, 3, 7, 14 and then 30 days. A mistake makes it due today. With a hint, it returns tomorrow.
Démarrer la séance|Start review
Tu es à jour|All caught up
À venir|Coming up
Commencer une leçon|Start a lesson
Ma progression|My progress
À réviser aujourd’hui|Due today
Les barres indiquent les exercices réussis. La partie foncée représente ceux déjà réussis sans aide.|The bars show solved exercises. The dark section shows those solved without help.
acquis sans aide|solved without help
avec aide|with help
consolidés sur trois jours distincts ou plus|reinforced on at least three different days
réussites autonomes sur|unaided successes in
tentatives depuis la V2, dont|attempts since V2, with
erreurs au total.|errors in total.
Dernier test|Last test
à passer|not taken
Travailler cette compétence|Practise this skill
Choisir une leçon|Choose a lesson
S’entraîner|Practise
Comparer deux positions|Compare two positions
Chaque damier montre le résultat du premier coup. Les cases dorées indiquent son trajet. Choisis la position à jouer|Each board shows the position after the first move. Gold squares mark its path. Choose a position
puis termine la suite sur le damier|then finish the sequence on the board
Les noirs ont encore des pièces mais aucun coup légal. Tu gagnes par blocage.|Black still has pieces but no legal move. You win by blockade.
La dernière pièce noire a disparu. Tu as gagné.|You took the last black piece. You win.
Même nombre de pièces.|Material is level.
en avance de|leads by
pièce|piece
pièces|pieces
Les noirs doivent prendre.|Black must capture.
Les noirs ont|Black has
coup possible|legal move
coups possibles|legal moves
Après la reprise en|After the recapture on
chaque camp a perdu|each side has lost
voisin blanc|white neighbour
voisins blancs|white neighbours
Les noirs n’ont aucune prise immédiate.|Black has no immediate capture.
Les noirs disposent de|Black has
coup|move
coups|moves
Le pion en|The man on
est à|is
rangée|row
rangées|rows
de la promotion|from promotion
Ta dame est en|Your king is on
Aucune prise noire immédiate ne peut la capturer.|Black cannot capture it immediately.
La dame noire ne peut pas te prendre au dernier coup. La partie est nulle.|The black king cannot take you on the last move. The game is drawn.
Quel plan est réalisable ?|Which plan is possible?
Compare les trois objectifs pour les blancs. Choisis le seul possible, puis joue-le sur le damier.|Compare White’s three objectives. Choose the only possible one, then play it on the board.
Voir le plan et passer à la pratique|Show the plan and start playing
Aucun coup ne remplit cette condition.|No move meets that condition.
Voici le plan à réaliser.|Here is the plan to carry out.
Bon choix. Joue maintenant le plan retenu.|Good choice. Now play your plan.
Fermer toutes les sorties des noirs en un coup.|Block every black move in one turn.
Atteindre la case 26 sans laisser de prise.|Reach square 26 without allowing a capture.
Occuper 22 ou 23 avec deux voisins blancs sans donner de prise.|Occupy 22 or 23 with two white neighbours without allowing a capture.
Atteindre le bord gauche sans laisser de prise.|Reach the left edge without allowing a capture.
Ne laisser aux noirs qu’un seul déplacement simple, sans prise.|Leave Black just one quiet move and no capture.
Déplacer un pion depuis la dernière rangée sans concéder de prise.|Move a back-row man without allowing a capture.
Entrer sur 28 ou 29 sans donner de prise.|Enter 28 or 29 without allowing a capture.
Forcer une prise noire d’exactement deux pièces.|Force Black to take exactly two pieces.
Atteindre la case 25 sans laisser de prise.|Reach square 25 without allowing a capture.
Passer à dame immédiatement sans donner de prise.|Promote immediately without allowing a capture.
`.trim().split('\n')
englishUI.push(...`
Découverte|Beginner
Intermédiaire|Intermediate
Avancé|Advanced
Menu de jeu|Play menu
Ordinateur|Computer
Deux joueurs|Two players
Jouer et analyser|Play and analyse
Reprendre la dernière partie|Resume last game
Nouvelle partie|New game
Adversaire|Opponent
Ordinateur · je joue les blancs|Computer · I play White
Ordinateur · je joue les noirs|Computer · I play Black
Deux joueurs sur ce damier|Two players on this board
Niveau de l’ordinateur|Computer strength
Commencer la partie|Start game
Étudier|Study
parties|games
Damier libre|Board editor
Composer|Set up
Mes parties|My games
Retour à la leçon|Back to lesson
Retour au jeu|Back to play
Trois parties pédagogiques simulées. Arrête-toi aux moments clés pour proposer ton coup ou explorer une variante.|Three simulated training games. Pause at key moments to predict a move or explore a variation.
Partie illisible|Cannot load game
Un mouvement enregistré est impossible.|A saved move is illegal.
Place au moins une pièce de chaque couleur.|Place at least one piece of each colour.
Composition|Board setup
Trait aux blancs|White to move
Trait aux noirs|Black to move
Maximum de 20 pièces par camp.|Maximum of 20 pieces per side.
Utilise « Variante » pour jouer ici.|Choose “Variation” to play from here.
Prise majoritaire obligatoire|You must take the most pieces
Choisis une pièce mobile|Choose a piece that can move
Continue la rafle|Continue capturing
gain prévu|likely win
perte prévue|likely loss
Ce coup termine la partie.|This move ends the game.
Le pion est promu en dame.|The man becomes a king.
Prise imposée en réponse, par exemple|A capture is compulsory, for example
La prise retire|This capture removes
sans reprise immédiate|without an immediate recapture
Ce coup occupe le centre sans laisser de prise.|This move occupies the centre without allowing a capture.
Pas de prise immédiate. Il reste|No immediate capture. Your opponent has
déplacement au camp adverse.|move left.
déplacements au camp adverse.|moves left.
Analyse des blancs|Analysis for White
Analyse des noirs|Analysis for Black
Coup joué|Move played
Estimations en pions pour le joueur au trait. Recherche locale sur|Estimates in units of one man for the side to move. Local search depth of
demi-coups, prolongée sur les prises.|plies, extended for captures.
Analyse de la partie|Game analysis
Coups examinés|Moves analysed
Moments à revoir|Key moments to review
Les écarts les plus importants selon une recherche rapide. Choisis un coup pour examiner la position avant de le jouer.|A quick search found these opportunities. Choose a move to see the position before it was played.
Aucun écart d’au moins un dixième de pion à cette profondeur.|No difference of at least a tenth of a man was found at this depth.
Essayer|Try
Atelier|Workshop
Choisis une pièce et place-la sur une case foncée. Les pions en dernière rangée deviennent des dames.|Select a piece and place it on a dark square. Men on the promotion row become kings.
Pion blanc|White man
Dame blanche|White king
Pion noir|Black man
Dame noire|Black king
Gomme|Eraser
Trait aux|Side to move
Vider|Clear
Position initiale|Starting position
Analyser et jouer à deux|Analyse and play both sides
Jouer contre l’ordinateur|Play against the computer
Les blancs avancent vers le haut du damier.|White moves up the board.
Les noirs avancent vers le haut du damier.|Black moves up the board.
Les noirs commencent cette position.|Black moves first in this position.
Position personnalisée.|Custom position.
au trait|to move
Contre l’ordinateur|Play the computer
Partie commentée|Annotated game
Partie locale|Local game
Blancs|White
Noirs|Black
prise|capture
prises|captures
Lecture|Play
Début|Start
Précédent|Previous
Coup suivant|Next move
Fin|End
Moment clé suivant|Next key moment
Revenir au début|Back to start
Les coups apparaîtront ici.|Moves will appear here.
Analyser|Analyse
Variante|Variation
Analyser la partie|Analyse game
Modifier la position|Edit position
Retourner|Flip board
Essayer une variante|Try a variation
La partie originale restera disponible. Une nouvelle partie commence à cette position avec le trait aux blancs.|The original game will remain available. A new game starts here with White to move.
La partie originale restera disponible. Une nouvelle partie commence à cette position avec le trait aux noirs.|The original game will remain available. A new game starts here with Black to move.
Jouer les deux camps|Play both sides
Victoire des Blancs|White wins
Victoire des Noirs|Black wins
par blocage|by blockade
par capture|by capture
Nulle par répétition|Draw by repetition
Nulle · 25 coups de dames par camp|Draw · 25 king moves per side
Nulle · limite de coups en finale|Draw · endgame move limit
`.trim().split('\n'))
