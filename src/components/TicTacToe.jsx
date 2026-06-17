'use client'

import { useState } from 'react'

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(''))
  const [isXTurn, setIsXTurn] = useState(true)

  const [score, setScore] = useState({
    X: 0,
    O: 0,
    Draw: 0,
  })

  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ]

  const getWinner = (currentBoard) => {
    for (let pattern of winningPatterns) {
      const [a, b, c] = pattern

      if (
        currentBoard[a] &&
        currentBoard[a] === currentBoard[b] &&
        currentBoard[a] === currentBoard[c]
      ) {
        return currentBoard[a]
      }
    }

    return null
  }

  const winner = getWinner(board)

  const handleClick = (index) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = isXTurn ? 'X' : 'O'

    setBoard(newBoard)

    const win = getWinner(newBoard)

    if (win) {
      setScore((prev) => ({
        ...prev,
        [win]: prev[win] + 1,
      }))
      return
    }

    if (!newBoard.includes('')) {
      setScore((prev) => ({
        ...prev,
        Draw: prev.Draw + 1,
      }))
      return
    }

    setIsXTurn(!isXTurn)
  }

  const restartGame = () => {
    setBoard(Array(9).fill(''))
    setIsXTurn(true)
  }

  const resetScore = () => {
    setBoard(Array(9).fill(''))
    setIsXTurn(true)

    setScore({
      X: 0,
      O: 0,
      Draw: 0,
    })
  }

  const isDraw =
    !winner &&
    board.every((cell) => cell !== '')

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">

        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          🎮 Tic Tac Toe
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Modern Responsive Game
        </p>

        {/* Scoreboard */}

        <div className="grid grid-cols-3 gap-3 mb-6">

          <div className="bg-blue-50 rounded-2xl p-4 text-center">
            <p className="text-gray-500 text-sm">X Wins</p>
            <p className="text-2xl font-bold text-blue-600">
              {score.X}
            </p>
          </div>

          <div className="bg-purple-50 rounded-2xl p-4 text-center">
            <p className="text-gray-500 text-sm">Draws</p>
            <p className="text-2xl font-bold text-purple-600">
              {score.Draw}
            </p>
          </div>

          <div className="bg-pink-50 rounded-2xl p-4 text-center">
            <p className="text-gray-500 text-sm">O Wins</p>
            <p className="text-2xl font-bold text-pink-600">
              {score.O}
            </p>
          </div>

        </div>

        {/* Status */}

        <div className="text-center mb-6">

          {winner ? (
            <h2 className="text-2xl font-bold text-green-600 animate-pulse">
              🎉 {winner} Wins!
            </h2>
          ) : isDraw ? (
            <h2 className="text-2xl font-bold text-purple-600">
              🤝 Match Draw
            </h2>
          ) : (
            <h2 className="text-lg font-semibold text-gray-700">
              ✨ Turn : {isXTurn ? 'X' : 'O'}
            </h2>
          )}

        </div>

        {/* Board */}

        <div className="grid grid-cols-3 gap-3">

          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className="
                aspect-square
                bg-white
                border
                border-gray-200
                rounded-2xl
                shadow-md
                hover:shadow-xl
                hover:scale-105
                transition-all
                duration-300
                flex
                items-center
                justify-center
                text-5xl
                font-bold
              "
            >
              <span
                className={
                  cell === 'X'
                    ? 'text-blue-500'
                    : 'text-pink-500'
                }
              >
                {cell}
              </span>
            </button>
          ))}

        </div>

        {/* Buttons */}

        <div className="flex gap-3 mt-6">

          <button
            onClick={restartGame}
            className="
            flex-1
            py-3
            rounded-xl
            bg-gradient-to-r
            from-blue-500
            to-purple-500
            text-white
            font-semibold
            hover:scale-105
            transition-all"
          >
            🔄 New Game
          </button>

          <button
            onClick={resetScore}
            className="
            flex-1
            py-3
            rounded-xl
            bg-gradient-to-r
            from-pink-500
            to-red-500
            text-white
            font-semibold
            hover:scale-105
            transition-all"
          >
            🗑 Reset Score
          </button>

        </div>

      </div>

    </div>
  )
}