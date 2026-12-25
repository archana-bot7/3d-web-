import { useEffect } from 'react'
import { initLenis } from './lib/motion'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import Hero from './components/Hero'
import Marquees from './components/Marquees'
import Bites from './components/Bites'
import Rail from './components/Rail'
import Names from './components/Names'
import Friends from './components/Friends'
import Carte from './components/Carte'
import Reserve from './components/Reserve'
import Hours from './components/Hours'
import Visit from './components/Visit'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => { initLenis() }, [])
  return (
    <>
      <Cursor /><Nav />
      <main>
        <Hero /><Marquees /><Bites /><Rail /><Names /><Friends /><Carte /><Reserve /><Hours /><Visit />
      </main>
      <Footer />
    </>
  )
}
