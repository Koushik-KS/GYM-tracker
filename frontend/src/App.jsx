import { BrowserRouter, Routes, Route } from 'react-router-dom'
import BottomNav from './components/layout/BottomNav'
import Home from './pages/Home'
import Diary from './pages/Diary'
import Scanner from './pages/Scanner'
import Coach from './pages/Coach'
import Profile from './pages/Profile'

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', paddingBottom: '110px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/diary" element={<Diary />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/coach" element={<Coach />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      <BottomNav />
    </BrowserRouter>
  )
}
export default App
