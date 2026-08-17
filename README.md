Offline Chess Game
About the Project
This is a simple offline chess game made with React.js.
Two players can play on the same computer. White and Black take turns moving pieces on the board.
Features
8 x 8 chess board
White and Black pieces
Select a chess piece
Turn-based play
Pawn, rook, knight, bishop, queen and king movement
Capturing pieces
Legal move checking
Prevents a move that leaves the king in check
Check detection
Checkmate detection
Stalemate detection
Move list
Move notation like `e2-e4`
Legal move highlighting
Undo move
Five-minute timer for each player
Timer stops when the game is over
Works offline
No backend or database is needed
Technologies
React.js
JavaScript
CSS
Vite
Project Structure
```text
src/
├── Components/
│   ├── ChessBoard.jsx
│   └── ChessBoard.css
├── utils/
│   └── chessBoard.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```
How to Run
Open the project folder in VS Code.
Install the packages:
```bash
npm install
```
Start the project:
```bash
npm run dev
```
Open the local URL shown by Vite in the terminal.
How to Play
White starts the game.
Click a piece to select it.
The possible legal squares are highlighted.
Click a highlighted square to move the piece.
Players take turns automatically.
The move list shows the moves made in the game.
Use Undo Move to go back one move.
The timer counts down for the player whose turn it is.
Chess Rules Used
The project checks the normal movement of the six chess pieces.
It also checks whether a move would leave the player's own king in check. If the next player has no legal move while in check, the game reports checkmate. If the player has no legal move but is not in check, the game reports stalemate.
What I Learned
While making this project, I practiced:
React `useState`
React `useEffect`
Handling click events
Rendering an 8 x 8 board with `.map()`
Checking chess piece movement
Keeping track of turns
Checking the king's safety
Using a timer with `setInterval`
Keeping a move history
Adding an undo feature
Note
This is a learning project for practicing React and JavaScript. It is an offline two-player game and does not use a server or database.