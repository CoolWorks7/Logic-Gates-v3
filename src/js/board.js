export default class Board {
    constructor(canvas, ctx) {
        this.canvas = canvas
        this.ctx = ctx

        this.#animate()
    }

    #animate() {
        // clear previous frame
        this.canvas.height = window.innerHeight
        this.canvas.width = window.innerWidth



        // re-animate
        requestAnimationFrame(this.#animate.bind(this))
    }
}