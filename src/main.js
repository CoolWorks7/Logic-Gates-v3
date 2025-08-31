import Board from './js/board'
import './style.css'

const drawingBoard = document.querySelector('#drawing-board')
drawingBoard.height = window.innerHeight
drawingBoard.width = window.innerWidth
const ctx = drawingBoard.getContext('2d')


let board = new Board(drawingBoard, ctx)

