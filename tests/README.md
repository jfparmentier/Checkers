Depuis le dossier du projet, exécuter les contrôles avec Node.js (facultatif).

    cat rules.js positions.js lessons.js strategy.js engine.js studies.js mastery.js progression.js english.js language.js tests/check.js | node

Pour régénérer les données à partir des graines fixes, exécuter ces commandes. Elles remplacent les banques existantes. Conserver les identifiants des exercices pour préserver les sauvegardes.

    cat rules.js tests/generate.js | node
    cat rules.js positions.js lessons.js tests/strategy.js | node
    cat rules.js positions.js lessons.js strategy.js engine.js tests/master.js | node

Le fichier studies.js associe des parties simulées à des annotations rédigées pour chaque moment clé. Le script tests/games.js peut générer des parties candidates avec rules.js et engine.js.

Aucun outil de développement n’est requis pour utiliser l’application.
