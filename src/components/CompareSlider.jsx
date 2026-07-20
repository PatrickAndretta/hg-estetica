import { useRef, useState } from 'react'

const MIN = 0
const MAX = 100
const STEP = 4

const clamp = (value) => Math.max(MIN, Math.min(MAX, value))

/**
 * Comparador antes/depois. Arraste (mouse ou toque) ou use as setas do teclado
 * com o marcador em foco. Passe `before`/`after` com URLs para trocar os
 * placeholders por fotos reais.
 */
function CompareSlider({ label, before, after }) {
  const [pos, setPos] = useState(50)
  const [dragging, setDragging] = useState(false)
  const frameRef = useRef(null)

  const setFromPointer = (event) => {
    const rect = frameRef.current.getBoundingClientRect()
    setPos(clamp(((event.clientX - rect.left) / rect.width) * 100))
  }

  const handlePointerDown = (event) => {
    setDragging(true)
    frameRef.current.setPointerCapture?.(event.pointerId)
    setFromPointer(event)
  }

  const handlePointerMove = (event) => {
    if (dragging) setFromPointer(event)
  }

  const stopDragging = () => setDragging(false)

  const handleKeyDown = (event) => {
    const keys = {
      ArrowLeft: () => setPos((p) => clamp(p - STEP)),
      ArrowRight: () => setPos((p) => clamp(p + STEP)),
      Home: () => setPos(MIN),
      End: () => setPos(MAX),
    }
    const action = keys[event.key]
    if (!action) return
    event.preventDefault()
    action()
  }

  return (
    <div
      className="compare"
      ref={frameRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onPointerLeave={stopDragging}
    >
      <div className="plc compare-layer compare-after">
        {after ? (
          <img src={after} alt={`Depois: ${label}`} />
        ) : (
          <span className="plc-label">[ foto DEPOIS: {label} ]</span>
        )}
      </div>

      <div
        className="plc compare-layer compare-before"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        {before ? (
          <img src={before} alt={`Antes: ${label}`} />
        ) : (
          <span className="plc-label">[ foto ANTES: {label} ]</span>
        )}
      </div>

      <span className="tag tag-before">ANTES</span>
      <span className="tag tag-after">DEPOIS</span>

      <div className="compare-divider" style={{ left: `${pos}%` }}>
        <button
          type="button"
          className="compare-handle"
          role="slider"
          aria-label={`Comparar antes e depois: ${label}`}
          aria-valuemin={MIN}
          aria-valuemax={MAX}
          aria-valuenow={Math.round(pos)}
          aria-valuetext={`${Math.round(pos)}% do antes visível`}
          onKeyDown={handleKeyDown}
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 8 6 12l4 4" />
            <path d="M14 8l4 4-4 4" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default CompareSlider
