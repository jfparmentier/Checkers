# Damier

**🇫🇷 Français** · [🇬🇧 English](README.en.md)

Damier est une application en français et en anglais pour apprendre les **dames internationales sur un damier de 10 × 10 cases**. Elle propose 99 leçons et 630 exercices pour apprendre à anticiper une rafle, comparer deux coups et construire un plan de jeu.

L'application fonctionne **hors ligne**, sans compte, sans serveur et sans installation. Elle utilise HTML5, CSS et JavaScript natif.

## Démarrage rapide

1. Sur la page GitHub du dépôt, choisissez **Code → Download ZIP** ou clonez le dépôt.
2. Extrayez l'archive si vous avez téléchargé le ZIP. Gardez les fichiers JavaScript et CSS à côté de [`index.html`](index.html).
3. Dans le dossier obtenu, ouvrez `index.html` par double-clic dans un navigateur récent.

Le sélecteur **Français / English**, en haut à droite, change la langue sans interrompre une partie ni modifier votre progression. Le navigateur mémorise votre choix.

Pour commencer, ouvrez **Parcours → Les fondamentaux → Le déplacement des pions**. Sélectionnez un pion blanc, puis une case marquée en jaune. Pour une rafle, sélectionnez chaque case d'arrivée dans l'ordre.

Le bouton **#** affiche les numéros des cases. La notation `31–26` désigne un déplacement et `32×21` une prise.

## Apprendre et réviser

Chaque leçon associe une explication, une démonstration au ralenti et des exercices interactifs. Utilisez **Indice** pour obtenir une aide progressive ou **Solution** pour observer la suite de coups. Un coup légal peut être refusé s'il ne remplit pas l'objectif de l'exercice.

| Niveau | Thème | Leçons | Exercices |
| ---: | --- | ---: | ---: |
| 1 | Les fondamentaux | 8 | 40 |
| 2 | Le sens de l'observation | 7 | 50 |
| 3 | Les combinaisons tactiques | 16 | 120 |
| 4 | Construire une position | 10 | 60 |
| 5 | L'art de l'échange | 8 | 50 |
| 6 | Le blocage | 10 | 70 |
| 7 | Le passage à dame | 8 | 50 |
| 8 | Les fins de partie | 12 | 80 |
| 9 | Élaborer un plan | 10 | 60 |
| 10 | Perfectionnement | 10 | 50 |
| | **Total** | **99** | **630** |

- **Entraînement** permet de tirer une position au hasard, de retravailler une difficulté ou de passer une évaluation de cinq exercices.
- **Réviser** présente les exercices du jour. Après une réussite sans aide à l'échéance, le prochain intervalle passe successivement à 1, 3, 7, 14 puis 30 jours.
- **Progression** détaille les résultats par compétence et distingue les réussites avec et sans aide.

## Jouer et analyser une partie

Dans **Jouer**, choisissez les blancs ou les noirs face à l'ordinateur, avec trois niveaux de difficulté, ou jouez à deux sur le même écran. Le **Damier libre** permet aussi de placer les pièces et de choisir le camp qui commence.

Pour étudier une décision, ouvrez **Jouer → Parties commentées** et choisissez l'une des trois parties simulées. Avancez jusqu'au **Moment clé suivant**, puis essayez de prévoir le prochain coup.

- **Analyser** compare les coups candidats et leurs suites. Un score positif favorise le camp qui doit jouer. Un point correspond approximativement à un pion.
- **Variante** permet de jouer une autre suite depuis la position affichée tout en conservant la partie d'origine.
- **Analyser la partie** repère les coups à revoir. Face à l'ordinateur, le bilan porte sur vos propres coups.

Le moteur calcule ses estimations dans le navigateur. Sa recherche est limitée en profondeur et ses conseils peuvent être imprécis, notamment en finale.

## Sauvegarder ou effacer sa progression

Damier enregistre la progression et les parties dans le `localStorage` du navigateur. Les données ne sont pas synchronisées entre appareils.

> [!IMPORTANT]
> À l'ouverture d'un fichier local, l'accès à la sauvegarde peut dépendre du navigateur et du chemin de `index.html`. Avant de déplacer le dossier, de changer de navigateur ou d'effacer vos données de navigation, utilisez **Réglages → Exporter**.

- Pour restaurer une sauvegarde, choisissez **Réglages → Importer** et sélectionnez le fichier JSON. Après confirmation, son contenu remplace les données actuelles.
- Pour recommencer les dix niveaux, choisissez **Réglages → Effacer ma progression** et confirmez. Les parties enregistrées et les réglages sont conservés.
- Pour reprendre une partie, ouvrez **Jouer → Mes parties**.

Le [guide d'utilisation](LISEZ-MOI.txt) complète ces instructions et rassemble les références pédagogiques.

## Développement et tests

Aucune compilation ni dépendance externe n'est nécessaire pour jouer. Node.js permet d'exécuter les contrôles automatisés depuis la racine du projet. Dans un terminal compatible avec les commandes Unix, lancez la commande suivante.

```sh
cat rules.js positions.js lessons.js strategy.js engine.js studies.js mastery.js progression.js english.js language.js tests/check.js | node
```

Les contrôles vérifient notamment les solutions des exercices, le calendrier de révision, les parties commentées et les traductions. Les [instructions de test](tests/README.md) décrivent aussi la génération des banques d'exercices.

## Aide et contributions

Pour signaler un problème, ouvrez une *issue* si cette fonctionnalité est activée sur le dépôt. Indiquez le navigateur utilisé, les étapes à reproduire, le résultat attendu et le résultat observé. Pour un exercice, précisez le niveau, la leçon, le numéro de l'exercice et les coups joués.

Pour proposer une modification, ouvrez une *pull request* en expliquant son objectif et les vérifications effectuées. Si vous modifiez les exercices, conservez leurs identifiants pour préserver les sauvegardes existantes.

Le propriétaire du dépôt assure la maintenance du projet. L'historique des commits permet de retrouver les contributions.

## Licence

Le code et les contenus originaux de Damier sont placés dans le domaine public dans les limites prévues par [CC0 1.0 universel](https://creativecommons.org/publicdomain/zero/1.0/deed.fr) (`CC0-1.0`).

Le [texte intégral de CC0](LICENSE) figure à la racine du dépôt. Les ressources externes citées dans le guide restent soumises à leurs propres conditions.
