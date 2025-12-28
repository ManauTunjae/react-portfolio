import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import Home from './pages/homepage/Home'

function App() {

  return (
    <>
      <BrowserRouter>
        <h1>Portfolio</h1>
        <Link to='/'>Homepage</Link>
        <Routes>
          <Route path='/' element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
