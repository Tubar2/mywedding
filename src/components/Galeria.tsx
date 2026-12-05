import { useState, type CSSProperties } from 'react'
import Lightbox from './Lightbox'
import './Galeria.css'

export interface FotoGaleria {
  id: string
  thumb: string
  full: string
  width: number
  height: number
  /** Versão para baixar (se ausente, o botão de download usa `full`). */
  download?: string
}

interface GaleriaProps {
  fotos: FotoGaleria[]
  /** Texto alternativo base; vira "<alt> — foto N". */
  alt: string
  /** Mostra o botão de baixar no Lightbox. */
  permitirDownload?: boolean
}

/**
 * Galeria em linhas justificadas (estilo Google Fotos): as fotos seguem a
 * ordem da esquerda para a direita, linha a linha, e cada linha preenche a
 * largura toda respeitando a proporção de cada foto.
 */
function Galeria({ fotos, alt, permitirDownload = false }: GaleriaProps) {
  const [selecionada, setSelecionada] = useState<number | null>(null)
  const total = fotos.length

  const indice = (i: number) => (i + total) % total

  return (
    <>
      <div className="galeria">
        {fotos.map((foto, index) => {
          const proporcao = foto.width / foto.height
          return (
            <button
              key={foto.id}
              className="galeria__item"
              style={{ '--r': proporcao } as CSSProperties}
              onClick={() => setSelecionada(index)}
              aria-label={`Ampliar foto ${index + 1}`}
            >
              <img
                className="galeria__foto"
                src={foto.thumb}
                alt={`${alt} — foto ${index + 1}`}
                width={foto.width}
                height={foto.height}
                loading="lazy"
                decoding="async"
              />
            </button>
          )
        })}
      </div>

      {selecionada !== null && (
        <Lightbox
          src={fotos[selecionada].full}
          alt={`${alt} — foto ${selecionada + 1}`}
          onClose={() => setSelecionada(null)}
          onPrev={() => setSelecionada(indice(selecionada - 1))}
          onNext={() => setSelecionada(indice(selecionada + 1))}
          counter={`${selecionada + 1} / ${total}`}
          preload={[
            fotos[indice(selecionada + 1)].full,
            fotos[indice(selecionada - 1)].full,
          ]}
          download={
            permitirDownload
              ? fotos[selecionada].download ?? fotos[selecionada].full
              : undefined
          }
        />
      )}
    </>
  )
}

export default Galeria
