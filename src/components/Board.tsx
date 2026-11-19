import type { BoardState } from "../types";
import { Cell } from "./Cell";

// import styled from "styled-components";

interface BoardProps {
  board: BoardState;
  cellClick: (index: number) => void;
  winningLine: number[] | null;
}


// const BoardGrid =styled.div`
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 10px;
//   width: 300px;
//   margin: 0 auto;
// `

export function Board({ board, cellClick, winningLine }: BoardProps) {
  return (
    <div className="grid grid-cols-3 gap-2.5 w-[300px] my-0 mx-auto">
      {board.map((cell, index) => (
        <Cell
          key={index}
          cell={cell}
          cellClick={() => cellClick(index)}
          isWinner={winningLine?.includes(index) ?? false}
        />
      ))}
    </div>
  );
}
