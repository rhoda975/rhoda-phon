import Hero from '../sections/Hero'
import About from '../sections/About'
import Portfolio from '../sections/Portfolio'
import Contact from '../sections/Contact'
import Footer from '../sections/Footer'
import Marquee from '../components/Marquee'

export default function Home({ active, goTo, ready }) {
  return (
    <>
      <main>
        <Hero goTo={goTo} ready={ready} />
        <About active={active} goTo={goTo} />
        <Marquee />
        <Portfolio active={active} />
        <Contact active={active} />
      </main>
      <Footer goTo={goTo} />
    </>
  )
}
