import './App.css'
import Footer from './components/Footer'
import MovieContent from './components/MovieContent'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import { MoviesProvider } from './context/MovieContext'

function App() {
  
  return (
    <MoviesProvider>
      <div className='min-h-screen bg-transparent text-white'>
      <Navbar />
      <main>
        <MovieContent />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
    </MoviesProvider>
  )
}

export default App
