import Navbar from './components/Navbar'
import ScrollExperience from './components/ScrollExperience'
import Apply from './components/Apply'
import FindUsOn from './components/FindUsOn'
import Footer from './components/Footer'

export default function App() {
  return (
    <main className="bg-dark">
      <Navbar />
      <ScrollExperience />
      <Apply />
      <FindUsOn />
      <Footer />
    </main>
  )
}
