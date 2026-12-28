import './Footer.css'
import { useCallback, useEffect, useRef } from 'react'

const defaultLinks = {
  instagram: '#',
  linkedin: '#',
  github: '#',
  resume: '#',
}

function Footer({ links = defaultLinks }) {
  const canvasRef = useRef(null)
  const strokesRef = useRef([])
  const drawingRef = useRef(false)
  const leftCanvasRef = useRef(false)

  const redrawCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    const bounds = canvas.getBoundingClientRect()
    const pixelRatio = window.devicePixelRatio || 1

    if (canvas.width !== Math.round(bounds.width * pixelRatio) || canvas.height !== Math.round(bounds.height * pixelRatio)) {
      canvas.width = Math.round(bounds.width * pixelRatio)
      canvas.height = Math.round(bounds.height * pixelRatio)
    }

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    context.clearRect(0, 0, bounds.width, bounds.height)
    context.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--dark-red').trim()
    context.fillStyle = context.strokeStyle
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.lineWidth = 3.5

    strokesRef.current.forEach((stroke) => {
      if (stroke.length === 1) {
        context.beginPath()
        context.arc(
          stroke[0].x * bounds.width,
          stroke[0].y * bounds.height,
          context.lineWidth / 2,
          0,
          Math.PI * 2
        )
        context.fill()
        return
      }

      if (stroke.length < 2) return

      context.beginPath()
      context.moveTo(stroke[0].x * bounds.width, stroke[0].y * bounds.height)
      for (let index = 1; index < stroke.length; index += 1) {
        context.lineTo(stroke[index].x * bounds.width, stroke[index].y * bounds.height)
      }
      context.stroke()
    })
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    redrawCanvas()
    const resizeObserver = new ResizeObserver(redrawCanvas)
    resizeObserver.observe(canvas)

    return () => resizeObserver.disconnect()
  }, [redrawCanvas])

  const getCanvasPoint = (event) => {
    const bounds = canvasRef.current.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height

    if (x < 0 || x > 1 || y < 0 || y > 1) return null

    return { x, y }
  }

  const startDrawing = (event) => {
    if (event.button !== 0) return

    const point = getCanvasPoint(event)
    if (!point) return

    event.preventDefault()
    drawingRef.current = true
    leftCanvasRef.current = false
    canvasRef.current.setPointerCapture(event.pointerId)
    strokesRef.current.push([point])
    redrawCanvas()
  }

  const draw = (event) => {
    if (!drawingRef.current) return

    event.preventDefault()
    const strokes = strokesRef.current
    const nextPoint = getCanvasPoint(event)

    if (!nextPoint) {
      leftCanvasRef.current = true
      return
    }

    if (leftCanvasRef.current) {
      leftCanvasRef.current = false
      strokes.push([nextPoint])
      redrawCanvas()
      return
    }

    const currentStroke = strokes[strokes.length - 1]
    const previousPoint = currentStroke[currentStroke.length - 1]
    const bounds = canvasRef.current.getBoundingClientRect()
    const distance = Math.hypot(
      (nextPoint.x - previousPoint.x) * bounds.width,
      (nextPoint.y - previousPoint.y) * bounds.height
    )

    if (distance < 1) return
    currentStroke.push(nextPoint)
    redrawCanvas()
  }

  const stopDrawing = (event) => {
    if (!drawingRef.current) return

    drawingRef.current = false
    leftCanvasRef.current = false
    if (canvasRef.current.hasPointerCapture(event.pointerId)) {
      canvasRef.current.releasePointerCapture(event.pointerId)
    }
  }

  const undo = () => {
    strokesRef.current.pop()
    redrawCanvas()
  }

  const clear = () => {
    strokesRef.current = []
    redrawCanvas()
  }

  return (
    <footer className="play-section">
      <div className="play-section__arrow" aria-hidden="true">
        ↓
      </div>

      <div className="play-section__content">
        <div className="play-section__copy">
          <h2 className="play-section__title">
            thank you for being here :)
          </h2>
          <p>play a while and make your own mahjong tile!</p>
        </div>

        <div className="play-section__art-area">
          <div className="play-section__placeholder" role="img" aria-label="Placeholder for play doodle artwork">
            <canvas
              ref={canvasRef}
              className="play-section__canvas"
              aria-label="Mahjong tile drawing canvas"
              onPointerDown={startDrawing}
              onPointerMove={draw}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
            />
          </div>
          <p className="play-section__doodle-note" aria-hidden="true">
            ← doodle here!
          </p>
          <div className="play-section__drawing-controls" aria-label="Drawing controls">
            <button type="button" className="play-section__drawing-button" onClick={undo}>undo</button>
            <button type="button" className="play-section__drawing-button" onClick={clear}>clear</button>
          </div>
        </div>
      </div>

      <div className="footer__bar" aria-label="Footer">
        <div className="footer__contacts" aria-label="Contact links">
          <a className="footer__contact-link" href={links.instagram} aria-label="Instagram" target="_blank" rel="noreferrer">
            <svg className="footer__icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
            </svg>
          </a>

          <a className="footer__contact-link" href={links.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
            <svg className="footer__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M5.4 8.4H2.2V21h3.2V8.4ZM3.8 3A1.9 1.9 0 1 0 3.8 6.8 1.9 1.9 0 0 0 3.8 3ZM21 13.7c0-3.8-2-5.6-4.7-5.6a4.1 4.1 0 0 0-3.7 2V8.4H9.4V21h3.2v-6.2c0-1.6.3-3.2 2.3-3.2s2 1.9 2 3.3V21H21v-7.3Z" />
            </svg>
          </a>

          <a className="footer__contact-link" href={links.github} aria-label="GitHub" target="_blank" rel="noreferrer">
            <svg className="footer__icon" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="currentColor" d="M12 2.4a9.7 9.7 0 0 0-3.1 18.9c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 0 1.6 1 1.6 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.7-1.4-2.3-.3-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7c-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5.1 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 1.9v2.8c0 .3.2.6.7.5A9.7 9.7 0 0 0 12 2.4Z" />
            </svg>
          </a>

          <a className="footer__resume" href={links.resume}>Resume</a>
        </div>

        <a className="footer__top" href="#about">Back to top</a>
      </div>
    </footer>
  )
}

export default Footer
