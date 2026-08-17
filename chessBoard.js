const whitePieces = ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"];

const blackPieces = ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"];

export function createBoard() {
  const board = [];

  board.push(blackPieces);

  board.push([
    "♟",
    "♟",
    "♟",
    "♟",
    "♟",
    "♟",
    "♟",
    "♟",
  ]);

  for (let i = 0; i < 4; i++) {
    board.push(["", "", "", "", "", "", "", ""]);
  }

  board.push([
    "♙",
    "♙",
    "♙",
    "♙",
    "♙",
    "♙",
    "♙",
    "♙",
  ]);

  board.push(whitePieces);

  return board;
}
export function getPieceColor(piece) {
  if (!piece) {
    return null;
  }

  const whitePieces = ["♙", "♖", "♘", "♗", "♕", "♔"];
  const blackPieces = ["♟", "♜", "♞", "♝", "♛", "♚"];

  if (whitePieces.includes(piece)) {
    return "white";
  }

  if (blackPieces.includes(piece)) {
    return "black";
  }

  return null;
}