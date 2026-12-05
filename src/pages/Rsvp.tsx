import { Link } from 'react-router-dom'
import './Rsvp.css'

// A confirmação de presença foi encerrada depois do casamento (31/10/2026).
// Os links de convite antigos (/rsvp/:codigo) continuam caindo aqui.
function Rsvp() {
  return (
    <main className="rsvp">
      <h1 className="rsvp__title">Já casamos!</h1>
      <p className="rsvp__subtitle">
        A confirmação de presença foi encerrada. Obrigado a todos que
        celebraram com a gente!
      </p>
      <Link to="/fotos" className="rsvp__link">
        Ver as fotos do casamento
      </Link>
    </main>
  )
}

export default Rsvp
