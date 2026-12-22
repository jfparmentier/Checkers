# Damier

[🇫🇷 Français](README.md) · **🇬🇧 English**

Damier teaches **international draughts on a 10 × 10 board** in English and French. Its 99 lessons and 630 exercises help you spot multiple captures, compare moves and build a game plan.

The app runs **offline** in your browser. You need no account, server or installation. It uses HTML5, CSS and vanilla JavaScript.

## Quick start

1. On the repository’s GitHub page, choose **Code → Download ZIP** or clone the repository.
2. If you downloaded the ZIP file, extract it. Keep the JavaScript and CSS files alongside [`index.html`](index.html).
3. Double-click `index.html` to open it in a modern browser.
4. Choose **🇬🇧 English** from the language selector at the top right. Your browser remembers your choice. You can switch languages during a game without losing your place or progress.

Start with **Course → The basics → Moving a man**. Select a white man, then a square highlighted in yellow. For a multiple capture, select each landing square in order.

Use the **#** button to display square numbers. In draughts notation, `31–26` is a move and `32×21` is a capture.

## Learning and review

Each lesson combines an explanation, a slow demonstration and interactive exercises. Select **Hint** for step-by-step guidance or **Solution** to watch the sequence. An exercise may reject a legal move if it misses the stated objective.

| Level | Topic | Lessons | Exercises |
| ---: | --- | ---: | ---: |
| 1 | The basics | 8 | 40 |
| 2 | Reading the board | 7 | 50 |
| 3 | Tactical combinations | 16 | 120 |
| 4 | Building a position | 10 | 60 |
| 5 | The art of exchanging | 8 | 50 |
| 6 | Blockades | 10 | 70 |
| 7 | Promotion | 8 | 50 |
| 8 | Endgames | 12 | 80 |
| 9 | Making a plan | 10 | 60 |
| 10 | Advanced play | 10 | 50 |
| | **Total** | **99** | **630** |

- **Practice** lets you try a random position, revisit difficult exercises or take a five-exercise test.
- **Review** shows the exercises due today. Each time you solve a due exercise without help, the interval before the next review increases through 1, 3, 7, 14 and 30 days.
- **Progress** breaks down your results by skill and shows which exercises you solved with and without help.

## Playing and analysing games

Open **Play** to play White or Black against the computer at one of three difficulty levels, or play against another person on the same screen. Use the **Board editor** to set up a position and choose which side moves first.

To study a decision, open **Play → Annotated games** and choose one of the three simulated games. Select **Next key moment**, then try to predict the next move.

- **Analyse** compares candidate moves and their continuations. A positive score favours the side to move. One point is roughly the value of one man.
- **Variation** starts a new line from the displayed position and keeps the original game intact.
- **Analyse game** identifies moves worth reviewing. When you play against the computer, the report focuses on your moves.

The engine runs in your browser. Its search depth is limited, so its recommendations can be inaccurate, especially in endgames.

## Saving and resetting progress

Damier saves your progress and games in your browser’s `localStorage`. Data does not sync across devices.

> [!IMPORTANT]
> When you open a local file, access to saved data can depend on the browser and the location of `index.html`. Use **Settings → Export** before moving the folder, switching browsers or clearing browsing data.

- To restore a backup, choose **Settings → Import** and select the JSON file. Once you confirm, the backup replaces your current progress and games.
- To restart all ten levels, choose **Settings → Reset my progress** and confirm. Your saved games and settings are preserved.
- To resume a game, open **Play → My games**.

The [user guide in French](LISEZ-MOI.txt) includes additional instructions and teaching resources.

## Development and testing

Playing requires no build step or external dependencies. To run the automated checks, install Node.js and run the following command from the project root in a Unix-compatible shell.

```sh
cat rules.js positions.js lessons.js strategy.js engine.js studies.js mastery.js progression.js english.js language.js tests/check.js | node
```

The checks cover exercise solutions, review scheduling, annotated games and translations. The [testing instructions in French](tests/README.md) also explain how to regenerate the exercise banks.

## Help and contributions

To report a problem, open an issue if the repository has issues enabled. Include your browser, steps to reproduce the problem, what you expected and what happened. For an exercise, include the level, lesson, exercise number and moves played.

To propose a change, open a pull request describing its purpose and how you tested it. If you edit exercises, keep their identifiers stable so existing saves remain usable.

The repository owner maintains the project. The commit history lists contributions.

## Licence

Damier’s code and original content are dedicated to the public domain to the extent permitted by [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/deed.en) (`CC0-1.0`).

The [full CC0 text](LICENSE) is in the repository root. External resources cited in the guide remain subject to their own terms.
