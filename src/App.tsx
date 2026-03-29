import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Library from './pages/Library'
import Search from './pages/Search'
import BookDetail from './pages/BookDetail'
import Profile from './pages/Profile'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Library />} />
        <Route path="/search" element={<Search />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
