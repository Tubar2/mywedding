import Galeria, { type FotoGaleria } from '../components/Galeria'
import manifestoPrewedding from '../data/fotos-prewedding.json'
import './Fotos.css'

const modulosThumb = import.meta.glob('../assets/images/fotos/*-thumb.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const modulosFull = import.meta.glob('../assets/images/fotos/*-full.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>

const PASTA = '../assets/images/fotos/'

// A ordem e as dimensões vêm do manifesto gerado por
// `npm run fotos:compress` (scripts/compress-fotos.mjs).
const fotosPrewedding: FotoGaleria[] = manifestoPrewedding
  .map(({ base, width, height }) => ({
    id: base,
    thumb: modulosThumb[`${PASTA}${base}-thumb.webp`],
    full: modulosFull[`${PASTA}${base}-full.webp`],
    width,
    height,
  }))
  .filter((foto) => foto.thumb && foto.full)

function Fotos() {
  return (
    <main className="fotos">
      <h1 className="fotos__title">Fotos</h1>
      <p className="fotos__subtitle">Alguns registros do nosso pré-wedding.</p>

      {fotosPrewedding.length === 0 ? (
        <p className="fotos__vazio">As fotos serão adicionadas em breve.</p>
      ) : (
        <div className="fotos__galeria">
          <Galeria fotos={fotosPrewedding} alt="Laiana & Ricardo" />
        </div>
      )}
    </main>
  )
}

export default Fotos
