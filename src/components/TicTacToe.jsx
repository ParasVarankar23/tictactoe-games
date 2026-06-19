'use client'

import { useState, useEffect, useRef } from 'react'

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(''))
  const [isXTurn, setIsXTurn] = useState(true)
  const [gameMode, setGameMode] = useState('human')
  const [isComputerThinking, setIsComputerThinking] = useState(false)
  const computerTimeoutRef = useRef(null)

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

  const getAvailableMoves = (currentBoard) => {
    const moves = []
    for (let i = 0; i < currentBoard.length; i++) {
      if (currentBoard[i] === '') {
        moves.push(i)
      }
    }
    return moves
  }

  // Optimized Minimax with alpha-beta pruning
  const minimax = (currentBoard, depth, isMaximizing, alpha = -Infinity, beta = Infinity) => {
    const winner = getWinner(currentBoard)
    
    if (winner === 'X') return -10 + depth
    if (winner === 'O') return 10 - depth
    if (!currentBoard.includes('')) return 0

    const availableMoves = getAvailableMoves(currentBoard)
    
    if (isMaximizing) {
      let bestScore = -Infinity
      for (let move of availableMoves) {
        const newBoard = [...currentBoard]
        newBoard[move] = 'O'
        const score = minimax(newBoard, depth + 1, false, alpha, beta)
        bestScore = Math.max(bestScore, score)
        alpha = Math.max(alpha, bestScore)
        if (beta <= alpha) break // Alpha-beta pruning
      }
      return bestScore
    } else {
      let bestScore = Infinity
      for (let move of availableMoves) {
        const newBoard = [...currentBoard]
        newBoard[move] = 'X'
        const score = minimax(newBoard, depth + 1, true, alpha, beta)
        bestScore = Math.min(bestScore, score)
        beta = Math.min(beta, bestScore)
        if (beta <= alpha) break // Alpha-beta pruning
      }
      return bestScore
    }
  }

  const getBestMove = (currentBoard) => {
    const availableMoves = getAvailableMoves(currentBoard)
    
    // If only one move available, return it immediately
    if (availableMoves.length === 1) {
      return availableMoves[0]
    }
    
    let bestScore = -Infinity
    let bestMove = availableMoves[0]

    for (let move of availableMoves) {
      const newBoard = [...currentBoard]
      newBoard[move] = 'O'
      const score = minimax(newBoard, 0, false)
      
      if (score > bestScore) {
        bestScore = score
        bestMove = move
      }
    }
    
    return bestMove
  }

  const winner = getWinner(board)
  const isDraw = !winner && board.every((cell) => cell !== '')

  

 const handleClick = (index) => {
  if (board[index] || winner || isDraw) return

  if (gameMode === 'computer') {
    // Player move (X)
    const newBoard = [...board]
    newBoard[index] = 'X'
    setBoard(newBoard)

    const win = getWinner(newBoard)

    if (win) {
      setScore((prev) => ({
        ...prev,
        X: prev.X + 1,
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

    setIsComputerThinking(true)

    setTimeout(() => {
      const bestMove = getBestMove(newBoard)

      if (bestMove !== undefined) {
        const computerBoard = [...newBoard]
        computerBoard[bestMove] = 'O'

        setBoard(computerBoard)

        const computerWin = getWinner(computerBoard)

        if (computerWin) {
          setScore((prev) => ({
            ...prev,
            O: prev.O + 1,
          }))
        } else if (!computerBoard.includes('')) {
          setScore((prev) => ({
            ...prev,
            Draw: prev.Draw + 1,
          }))
        }
      }

      setIsComputerThinking(false)
    }, 500)

    return
  }

  // Human vs Human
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

  // Computer's turn - INSTANT MOVE (no delay)
useEffect(() => {
  if (computerTimeoutRef.current) {
    clearTimeout(computerTimeoutRef.current)
    computerTimeoutRef.current = null
  }

  if (
    gameMode === 'computer' &&
    !isXTurn &&
    !winner &&
    !isDraw &&
    !isComputerThinking
  ) {
    setIsComputerThinking(true)

    computerTimeoutRef.current = setTimeout(() => {
      const bestMove = getBestMove(board)

      if (bestMove !== undefined) {
        makeMove(bestMove, 'O')
      }

      setIsComputerThinking(false)
      computerTimeoutRef.current = null
    }, 0)

    return () => {
      if (computerTimeoutRef.current) {
        clearTimeout(computerTimeoutRef.current)
        computerTimeoutRef.current = null
      }
    }
  }
}, [isXTurn, board, gameMode, winner, isDraw])

  const restartGame = () => {
    if (computerTimeoutRef.current) {
      clearTimeout(computerTimeoutRef.current)
      computerTimeoutRef.current = null
    }
    setBoard(Array(9).fill(''))
    setIsXTurn(true)
    setIsComputerThinking(false)
  }

  const resetScore = () => {
    if (computerTimeoutRef.current) {
      clearTimeout(computerTimeoutRef.current)
      computerTimeoutRef.current = null
    }
    setBoard(Array(9).fill(''))
    setIsXTurn(true)
    setIsComputerThinking(false)
    setScore({
      X: 0,
      O: 0,
      Draw: 0,
    })
  }

  const changeGameMode = (mode) => {
    if (computerTimeoutRef.current) {
      clearTimeout(computerTimeoutRef.current)
      computerTimeoutRef.current = null
    }
    setGameMode(mode)
    setBoard(Array(9).fill(''))
    setIsXTurn(true)
    setIsComputerThinking(false)
    if (mode === 'computer') {
      setIsXTurn(true)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-6">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
          🎮 Tic Tac Toe
        </h1>
        <p className="text-center text-gray-500 mb-6">
          {gameMode === 'human' ? '👥 vs Human' : '🤖 vs Computer'}
        </p>

        {/* Game Mode Selection */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => changeGameMode('human')}
            className={`flex-1 py-2 rounded-xl font-semibold transition-all ${
              gameMode === 'human'
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            👥 vs Human
          </button>
          <button
            onClick={() => changeGameMode('computer')}
            className={`flex-1 py-2 rounded-xl font-semibold transition-all ${
              gameMode === 'computer'
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            🤖 vs Computer
          </button>
        </div>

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
              {gameMode === 'computer' && winner === 'O' && (
                <span className="block text-sm text-gray-500 mt-1">
                  🤖 Computer wins!
                </span>
              )}
              {gameMode === 'computer' && winner === 'X' && (
                <span className="block text-sm text-gray-500 mt-1">
                  🏆 You win!
                </span>
              )}
            </h2>
          ) : isDraw ? (
            <h2 className="text-2xl font-bold text-purple-600">
              🤝 Match Draw
            </h2>
          ) : isComputerThinking ? (
            <h2 className="text-lg font-semibold text-gray-700">
              🤖 Computer is thinking...
            </h2>
          ) : (
            <h2 className="text-lg font-semibold text-gray-700">
              ✨ {isXTurn ? (gameMode === 'computer' ? 'Your' : "X's") : gameMode === 'computer' ? "Computer's (O)" : "O's"} Turn
              {gameMode === 'computer' && isXTurn && (
                <span className="block text-sm text-gray-500">
                  You are X
                </span>
              )}
            </h2>
          )}
        </div>

        {/* Board */}
        <div className="grid grid-cols-3 gap-3">
          {board.map((cell, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              disabled={isComputerThinking || (gameMode === 'computer' && !isXTurn)}
              className={`
                aspect-square
                bg-white
                border
                border-gray-200
                rounded-2xl
                shadow-md
                hover:shadow-xl
                transition-all
                duration-300
                flex
                items-center
                justify-center
                text-5xl
                font-bold
                ${!isComputerThinking && !(gameMode === 'computer' && !isXTurn) ? 'hover:scale-105' : ''}
                ${isComputerThinking || (gameMode === 'computer' && !isXTurn) ? 'cursor-not-allowed opacity-80' : 'cursor-pointer'}
              `}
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
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold hover:scale-105 transition-all"
          >
            🔄 New Game
          </button>
          <button
            onClick={resetScore}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-red-500 text-white font-semibold hover:scale-105 transition-all"
          >
            🗑 Reset Score
          </button>
        </div>
      </div>
    </div>
  )
}
