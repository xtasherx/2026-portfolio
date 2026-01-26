import './App.css'
import Sidebar from './components/Sidebar'
import About from './components/About'
import Work from './components/Work'
import Contact from './components/Contact'

function App() {
  return (
    <div className="App">
      <Sidebar />
      <main className="main-content">
        <About />
        <Work />
        <Contact />
      </main>
    </div>
  )
}

export default App
