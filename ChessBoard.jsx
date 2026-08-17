import { useState, useEffect } from "react";
import { createBoard } from "../utils/chessBoard";
import "./ChessBoard.css";

function ChessBoard() {
  const [board, setBoard] = useState(createBoard());
  const [selected, setSelected] = useState(null);
  const [turn, setTurn] = useState("white");
  const [message, setMessage] = useState("");

  const [whiteTime, setWhiteTime] = useState(300);
  const [blackTime, setBlackTime] = useState(300);

  const [moves, setMoves] = useState([]);
  const [history, setHistory] = useState([]);
  const [gameOver, setGameOver] = useState(false);

  const isWhitePiece = (piece) => {
    return "♙♖♘♗♕♔".includes(piece);
  };

  const isBlackPiece = (piece) => {
    return "♟♜♞♝♛♚".includes(piece);
  };

  // Timer
  useEffect(() => {
    if (gameOver) {
      return;
    }

    const timer = setInterval(() => {
      if (turn === "white") {
        setWhiteTime((time) => {
          if (time <= 1) {
            setMessage("White's time is over! Black wins.");
            setGameOver(true);
            return 0;
          }

          return time - 1;
        });
      } else {
        setBlackTime((time) => {
          if (time <= 1) {
            setMessage("Black's time is over! White wins.");
            setGameOver(true);
            return 0;
          }

          return time - 1;
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [turn, gameOver]);

  // Pawn movement
  const isLegalPawnMove = (
    currentBoard,
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    const piece = currentBoard[fromRow][fromCol];
    const target = currentBoard[toRow][toCol];

    const white = isWhitePiece(piece);

    // White moves up the board and black moves down
    const direction = white ? -1 : 1;

    // Starting row of the pawn
    const startRow = white ? 6 : 1;

    // Move one square forward
    if (
      fromCol === toCol &&
      toRow === fromRow + direction &&
      target === ""
    ) {
      return true;
    }

    // Move two squares from starting position
    if (
      fromCol === toCol &&
      fromRow === startRow &&
      toRow === fromRow + direction * 2 &&
      target === "" &&
      currentBoard[fromRow + direction][fromCol] === ""
    ) {
      return true;
    }

    // Capture diagonally
    if (
      Math.abs(toCol - fromCol) === 1 &&
      toRow === fromRow + direction &&
      target !== ""
    ) {
      if (white && isBlackPiece(target)) {
        return true;
      }

      if (!white && isWhitePiece(target)) {
        return true;
      }
    }

    return false;
  };

  // Rook movement
  const isLegalRookMove = (
    currentBoard,
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    if (fromRow !== toRow && fromCol !== toCol) {
      return false;
    }

    const rowDirection =
      toRow > fromRow ? 1 : toRow < fromRow ? -1 : 0;

    const colDirection =
      toCol > fromCol ? 1 : toCol < fromCol ? -1 : 0;

    let row = fromRow + rowDirection;
    let col = fromCol + colDirection;

    while (row !== toRow || col !== toCol) {
      if (currentBoard[row][col] !== "") {
        return false;
      }

      row += rowDirection;
      col += colDirection;
    }

    return true;
  };

  // Knight movement
  const isLegalKnightMove = (
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    return (
      (rowDiff === 2 && colDiff === 1) ||
      (rowDiff === 1 && colDiff === 2)
    );
  };

  // Bishop movement
  const isLegalBishopMove = (
    currentBoard,
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    if (rowDiff === 0 || rowDiff !== colDiff) {
      return false;
    }

    const rowDirection = toRow > fromRow ? 1 : -1;
    const colDirection = toCol > fromCol ? 1 : -1;

    let row = fromRow + rowDirection;
    let col = fromCol + colDirection;

    while (row !== toRow || col !== toCol) {
      if (currentBoard[row][col] !== "") {
        return false;
      }

      row += rowDirection;
      col += colDirection;
    }

    return true;
  };

  // Queen movement
  const isLegalQueenMove = (
    currentBoard,
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    const straight =
      fromRow === toRow || fromCol === toCol;

    const diagonal =
      rowDiff === colDiff && rowDiff !== 0;

    if (!straight && !diagonal) {
      return false;
    }

    const rowDirection =
      toRow > fromRow ? 1 : toRow < fromRow ? -1 : 0;

    const colDirection =
      toCol > fromCol ? 1 : toCol < fromCol ? -1 : 0;

    let row = fromRow + rowDirection;
    let col = fromCol + colDirection;

    while (row !== toRow || col !== toCol) {
      if (currentBoard[row][col] !== "") {
        return false;
      }

      row += rowDirection;
      col += colDirection;
    }

    return true;
  };

  // King movement
  const isLegalKingMove = (
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    const rowDiff = Math.abs(toRow - fromRow);
    const colDiff = Math.abs(toCol - fromCol);

    return (
      rowDiff <= 1 &&
      colDiff <= 1 &&
      (rowDiff !== 0 || colDiff !== 0)
    );
  };

  // Find king
  const findKing = (currentBoard, color) => {
    const king = color === "white" ? "♔" : "♚";

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (currentBoard[row][col] === king) {
          return { row, col };
        }
      }
    }

    return null;
  };

  // Check if a square is under attack
  const isSquareUnderAttack = (
    currentBoard,
    row,
    col,
    attackingColor
  ) => {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const piece = currentBoard[r][c];

        if (attackingColor === "white" && !isWhitePiece(piece)) {
          continue;
        }

        if (attackingColor === "black" && !isBlackPiece(piece)) {
          continue;
        }

        const rowDiff = Math.abs(row - r);
        const colDiff = Math.abs(col - c);

        // King
        if (
          (piece === "♔" || piece === "♚") &&
          rowDiff <= 1 &&
          colDiff <= 1 &&
          (rowDiff !== 0 || colDiff !== 0)
        ) {
          return true;
        }

        // Knight
        if (
          (piece === "♘" || piece === "♞") &&
          ((rowDiff === 2 && colDiff === 1) ||
            (rowDiff === 1 && colDiff === 2))
        ) {
          return true;
        }

        // White pawn
        if (
          piece === "♙" &&
          row - r === -1 &&
          colDiff === 1
        ) {
          return true;
        }

        // Black pawn
        if (
          piece === "♟" &&
          row - r === 1 &&
          colDiff === 1
        ) {
          return true;
        }

        // Rook and queen
        if (
          piece === "♖" ||
          piece === "♜" ||
          piece === "♕" ||
          piece === "♛"
        ) {
          if (r === row || c === col) {
            const rowStep =
              row === r ? 0 : row > r ? 1 : -1;

            const colStep =
              col === c ? 0 : col > c ? 1 : -1;

            let checkRow = r + rowStep;
            let checkCol = c + colStep;
            let clear = true;

            while (
              checkRow !== row ||
              checkCol !== col
            ) {
              if (currentBoard[checkRow][checkCol] !== "") {
                clear = false;
                break;
              }

              checkRow += rowStep;
              checkCol += colStep;
            }

            if (clear) {
              return true;
            }
          }
        }

        // Bishop and queen
        if (
          piece === "♗" ||
          piece === "♝" ||
          piece === "♕" ||
          piece === "♛"
        ) {
          if (rowDiff === colDiff && rowDiff !== 0) {
            const rowStep = row > r ? 1 : -1;
            const colStep = col > c ? 1 : -1;

            let checkRow = r + rowStep;
            let checkCol = c + colStep;
            let clear = true;

            while (
              checkRow !== row ||
              checkCol !== col
            ) {
              if (currentBoard[checkRow][checkCol] !== "") {
                clear = false;
                break;
              }

              checkRow += rowStep;
              checkCol += colStep;
            }

            if (clear) {
              return true;
            }
          }
        }
      }
    }

    return false;
  };

  // Check
  const isKingInCheck = (currentBoard, color) => {
    const kingPosition = findKing(currentBoard, color);

    if (!kingPosition) {
      return true;
    }

    const opponent =
      color === "white" ? "black" : "white";

    return isSquareUnderAttack(
      currentBoard,
      kingPosition.row,
      kingPosition.col,
      opponent
    );
  };

  // Basic movement check
  const canMovePiece = (
    currentBoard,
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    const piece = currentBoard[fromRow][fromCol];
    const target = currentBoard[toRow][toCol];

    if (piece === "") {
      return false;
    }

    // A king cannot be captured directly
    if (target === "♔" || target === "♚") {
      return false;
    }

    const white = isWhitePiece(piece);

    // Cannot capture own piece
    if (
      target !== "" &&
      ((white && isWhitePiece(target)) ||
        (!white && isBlackPiece(target)))
    ) {
      return false;
    }

    if (piece === "♙" || piece === "♟") {
      return isLegalPawnMove(
        currentBoard,
        fromRow,
        fromCol,
        toRow,
        toCol
      );
    }

    if (piece === "♖" || piece === "♜") {
      return isLegalRookMove(
        currentBoard,
        fromRow,
        fromCol,
        toRow,
        toCol
      );
    }

    if (piece === "♘" || piece === "♞") {
      return isLegalKnightMove(
        fromRow,
        fromCol,
        toRow,
        toCol
      );
    }

    if (piece === "♗" || piece === "♝") {
      return isLegalBishopMove(
        currentBoard,
        fromRow,
        fromCol,
        toRow,
        toCol
      );
    }

    if (piece === "♕" || piece === "♛") {
      return isLegalQueenMove(
        currentBoard,
        fromRow,
        fromCol,
        toRow,
        toCol
      );
    }

    if (piece === "♔" || piece === "♚") {
      return isLegalKingMove(
        fromRow,
        fromCol,
        toRow,
        toCol
      );
    }

    return false;
  };

  // Make a temporary board
  const simulateMove = (
    currentBoard,
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    const newBoard = currentBoard.map((row) => [...row]);

    newBoard[toRow][toCol] = newBoard[fromRow][fromCol];
    newBoard[fromRow][fromCol] = "";

    return newBoard;
  };

  // Full legal move check
  const isMoveLegal = (
    currentBoard,
    color,
    fromRow,
    fromCol,
    toRow,
    toCol
  ) => {
    if (
      !canMovePiece(
        currentBoard,
        fromRow,
        fromCol,
        toRow,
        toCol
      )
    ) {
      return false;
    }

    const testBoard = simulateMove(
      currentBoard,
      fromRow,
      fromCol,
      toRow,
      toCol
    );

    return !isKingInCheck(testBoard, color);
  };

  // Find all legal moves
  const getLegalMoves = (
    currentBoard,
    fromRow,
    fromCol
  ) => {
    const piece = currentBoard[fromRow][fromCol];

    if (piece === "") {
      return [];
    }

    const color = isWhitePiece(piece)
      ? "white"
      : "black";

    const legalMoves = [];

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        if (
          isMoveLegal(
            currentBoard,
            color,
            fromRow,
            fromCol,
            row,
            col
          )
        ) {
          legalMoves.push({ row, col });
        }
      }
    }

    return legalMoves;
  };

  // Checkmate
  const isCheckmate = (currentBoard, color) => {
    if (!isKingInCheck(currentBoard, color)) {
      return false;
    }

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = currentBoard[row][col];

        if (piece === "") {
          continue;
        }

        if (color === "white" && !isWhitePiece(piece)) {
          continue;
        }

        if (color === "black" && !isBlackPiece(piece)) {
          continue;
        }

        const legalMoves = getLegalMoves(
          currentBoard,
          row,
          col
        );

        if (legalMoves.length > 0) {
          return false;
        }
      }
    }

    return true;
  };

  // Stalemate
  const isStalemate = (currentBoard, color) => {
    if (isKingInCheck(currentBoard, color)) {
      return false;
    }

    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const piece = currentBoard[row][col];

        if (piece === "") {
          continue;
        }

        if (color === "white" && !isWhitePiece(piece)) {
          continue;
        }

        if (color === "black" && !isBlackPiece(piece)) {
          continue;
        }

        if (
          getLegalMoves(currentBoard, row, col).length > 0
        ) {
          return false;
        }
      }
    }

    return true;
  };

  // Square name for move notation
  const getSquareName = (row, col) => {
    const files = "abcdefgh";
    return `${files[col]}${8 - row}`;
  };

  // Move notation
  const createMoveNotation = (
    piece,
    fromRow,
    fromCol,
    toRow,
    toCol,
    captured
  ) => {
    const pieceNames = {
      "♔": "K",
      "♕": "Q",
      "♖": "R",
      "♗": "B",
      "♘": "N",
      "♚": "K",
      "♛": "Q",
      "♜": "R",
      "♝": "B",
      "♞": "N"
    };

    const destination = getSquareName(toRow, toCol);
    const pieceName = pieceNames[piece] || "";

    if (pieceName === "") {
      if (captured) {
        const fromSquare = getSquareName(
          fromRow,
          fromCol
        );

        return `${fromSquare[0]}x${destination}`;
      }

      return destination;
    }

    if (captured) {
      return `${pieceName}x${destination}`;
    }

    return `${pieceName}${destination}`;
  };

  // Click a square
  const handleSquareClick = (row, col) => {
    if (gameOver) {
      return;
    }

    const piece = board[row][col];

    // Nothing is selected yet
    if (selected === null) {
      if (piece === "") {
        return;
      }

      const correctTurn =
        (turn === "white" && isWhitePiece(piece)) ||
        (turn === "black" && isBlackPiece(piece));

      if (correctTurn) {
        setSelected({ row, col });
        setMessage("");
      }

      return;
    }

    const fromRow = selected.row;
    const fromCol = selected.col;
    const movingPiece = board[fromRow][fromCol];

    // Click the selected square again
    if (fromRow === row && fromCol === col) {
      setSelected(null);
      return;
    }

    // Select another piece of the same player
    if (
      piece !== "" &&
      ((isWhitePiece(movingPiece) && isWhitePiece(piece)) ||
        (isBlackPiece(movingPiece) && isBlackPiece(piece)))
    ) {
      const correctTurn =
        (turn === "white" && isWhitePiece(piece)) ||
        (turn === "black" && isBlackPiece(piece));

      if (correctTurn) {
        setSelected({ row, col });
        setMessage("");
      }

      return;
    }

    const legalMove = isMoveLegal(
      board,
      turn,
      fromRow,
      fromCol,
      row,
      col
    );

    if (!legalMove) {
      if (isKingInCheck(board, turn)) {
        setMessage(
          `${turn === "white" ? "White" : "Black"} is in check. You must protect your king.`
        );
      } else {
        setMessage("Illegal move! This move is not allowed.");
      }

      setSelected(null);
      return;
    }

    // Save current position for undo
    setHistory((oldHistory) => [
      ...oldHistory,
      {
        board: board.map((r) => [...r]),
        turn,
        whiteTime,
        blackTime,
        moves: [...moves],
        message
      }
    ]);

    const newBoard = simulateMove(
      board,
      fromRow,
      fromCol,
      row,
      col
    );

    const moveNotation = createMoveNotation(
      movingPiece,
      fromRow,
      fromCol,
      row,
      col,
      piece !== ""
    );

    const newMoves = [...moves, moveNotation];

    const nextTurn =
      turn === "white" ? "black" : "white";

    setBoard(newBoard);
    setMoves(newMoves);
    setSelected(null);
    setTurn(nextTurn);

    // Checkmate
    if (isCheckmate(newBoard, nextTurn)) {
      setMessage(
        `${nextTurn === "white" ? "White" : "Black"} is in Checkmate! ${
          turn === "white" ? "White" : "Black"
        } wins.`
      );

      setGameOver(true);
      return;
    }

    // Stalemate
    if (isStalemate(newBoard, nextTurn)) {
      setMessage("Draw by Stalemate!");
      setGameOver(true);
      return;
    }

    // Check
    if (isKingInCheck(newBoard, nextTurn)) {
      setMessage(
        `${nextTurn === "white" ? "White" : "Black"} is in Check!`
      );
    } else {
      setMessage("");
    }
  };

  // Undo
  const undoMove = () => {
    if (history.length === 0) {
      return;
    }

    const previous = history[history.length - 1];

    setBoard(previous.board);
    setTurn(previous.turn);
    setWhiteTime(previous.whiteTime);
    setBlackTime(previous.blackTime);
    setMoves(previous.moves);
    setMessage(previous.message);
    setSelected(null);

    setHistory(history.slice(0, history.length - 1));
    setGameOver(false);
  };

  // Format timer
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  const selectedMoves =
    selected !== null
      ? getLegalMoves(board, selected.row, selected.col)
      : [];

  return (
    <div className="chess-container">
      <div className="players-timer">
        <div
          className={`timer ${
            turn === "white" && !gameOver
              ? "active-timer"
              : "paused-timer"
          }`}
        >
          <strong>White</strong>
          <span>{formatTime(whiteTime)}</span>

          {turn === "white" && !gameOver ? (
            <small>● Active</small>
          ) : (
            <small>⏸ Paused</small>
          )}
        </div>

        <div
          className={`timer ${
            turn === "black" && !gameOver
              ? "active-timer"
              : "paused-timer"
          }`}
        >
          <strong>Black</strong>
          <span>{formatTime(blackTime)}</span>

          {turn === "black" && !gameOver ? (
            <small>● Active</small>
          ) : (
            <small>⏸ Paused</small>
          )}
        </div>
      </div>

      <h2 className="turn">
        Turn: {turn === "white" ? "White" : "Black"}
      </h2>

      {message && (
        <h3 className="game-message">{message}</h3>
      )}

      <div className="chess-layout">
        <div className="chess-board">
          {board.map((row, rowIndex) =>
            row.map((piece, colIndex) => {
              const isSelected =
                selected?.row === rowIndex &&
                selected?.col === colIndex;

              const isLegalMove = selectedMoves.some(
                (move) =>
                  move.row === rowIndex &&
                  move.col === colIndex
              );

              const isCapture =
                isLegalMove && piece !== "";

              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={`square ${
                    (rowIndex + colIndex) % 2 === 0
                      ? "light"
                      : "dark"
                  } ${isSelected ? "selected" : ""} ${
                    isLegalMove ? "legal-move" : ""
                  } ${isCapture ? "capture-move" : ""}`}
                  onClick={() =>
                    handleSquareClick(rowIndex, colIndex)
                  }
                >
                  {piece}
                </div>
              );
            })
          )}
        </div>

        <div className="move-panel">
          <h3>Move List</h3>

          {moves.length === 0 ? (
            <p className="no-moves">No moves yet</p>
          ) : (
            <div className="move-list">
              {moves.map((move, index) => (
                <div
                  className="move-item"
                  key={`${move}-${index}`}
                >
                  <span>{index + 1}.</span>
                  <span>{move}</span>
                </div>
              ))}
            </div>
          )}

          <button
            className="undo-button"
            onClick={undoMove}
            disabled={history.length === 0}
          >
            ↩ Undo Move
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChessBoard;