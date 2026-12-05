import { Link } from 'react-router-dom'
import FloresMobile from '../components/FloresMobile'
import logoLR from '../assets/images/logo-LR.svg'
import flowerBackground from '../assets/images/flower-background.webp'
import './Home.css'

function Home() {
  return (
    <main className="home">
      <section className="home__hero">
        <div className="home__hero-content">
          <img className="home__logo" src={logoLR} alt="Laiana & Ricardo" />
          <h1 className="home__names">Laiana &amp; Ricardo</h1>
          <p className="home__casamos">Casamos!</p>
          <p className="home__date">31 de outubro de 2026</p>
          <p className="home__local">
            Espaço Araucária Village · Piracaia, SP
          </p>
          <p className="home__agradecimento">
            Obrigado a todos que estiveram com a gente nesse dia tão especial.
          </p>
          <Link to="/fotos" className="home__cta">
            Ver as fotos
          </Link>
        </div>
        <FloresMobile />
        <img
          className="home__flowers"
          src={flowerBackground}
          alt=""
          aria-hidden="true"
        />
      </section>
    </main>
  )
}

export default Home
