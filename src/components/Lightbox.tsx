import { useEffect, useRef } from 'react'
import './Lightbox.css'

interface LightboxProps {
  src: string
  alt: string
  onClose: () => void
  onPrev?: () => void
  onNext?: () => void
  counter?: string
  /** Imagens a carregar antes (as vizinhas), para a troca ser instantânea. */
  preload?: string[]
  /** Se definido, mostra um botão para baixar esta URL. */
  download?: string
}

const DISTANCIA_MINIMA_SWIPE = 50

function Lightbox({
  src,
  alt,
  onClose,
  onPrev,
  onNext,
  counter,
  preload,
  download,
}: LightboxProps) {
  const inicioToque = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev?.()
      if (event.key === 'ArrowRight') onNext?.()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose, onPrev, onNext])

  // Trava a rolagem da página de trás enquanto o Lightbox está aberto.
  useEffect(() => {
    const anterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = anterior
    }
  }, [])

  useEffect(() => {
    for (const url of preload ?? []) {
      const imagem = new Image()
      imagem.src = url
    }
  }, [preload])

  function onTouchStart(event: React.TouchEvent) {
    const toque = event.touches[0]
    inicioToque.current = { x: toque.clientX, y: toque.clientY }
  }

  function onTouchEnd(event: React.TouchEvent) {
    const inicio = inicioToque.current
    inicioToque.current = null
    if (!inicio) return

    const toque = event.changedTouches[0]
    const dx = toque.clientX - inicio.x
    const dy = toque.clientY - inicio.y

    if (Math.abs(dx) < DISTANCIA_MINIMA_SWIPE || Math.abs(dx) < Math.abs(dy)) {
      return
    }
    if (dx > 0) onPrev?.()
    else onNext?.()
  }

  return (
    <div
      className="lightbox"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="dialog"
      aria-modal="true"
    >
      <div className="lightbox__acoes">
        {download && (
          <a
            className="lightbox__botao"
            href={download}
            download
            target="_blank"
            rel="noopener"
            aria-label="Baixar foto"
            title="Baixar foto"
            onClick={(event) => event.stopPropagation()}
          >
            ↓
          </a>
        )}
        <button
          className="lightbox__botao lightbox__botao--fechar"
          aria-label="Fechar"
          onClick={onClose}
        >
          ×
        </button>
      </div>

      {onPrev && (
        <button
          className="lightbox__nav lightbox__nav--prev"
          aria-label="Foto anterior"
          onClick={(event) => {
            event.stopPropagation()
            onPrev()
          }}
        >
          ‹
        </button>
      )}

      <img
        key={src}
        className="lightbox__image"
        src={src}
        alt={alt}
        onClick={(event) => event.stopPropagation()}
      />

      {onNext && (
        <button
          className="lightbox__nav lightbox__nav--next"
          aria-label="Próxima foto"
          onClick={(event) => {
            event.stopPropagation()
            onNext()
          }}
        >
          ›
        </button>
      )}

      {counter && <span className="lightbox__counter">{counter}</span>}
    </div>
  )
}

export default Lightbox
