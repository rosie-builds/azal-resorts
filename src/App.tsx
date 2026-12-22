import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Footer, Header } from './components/Layout'
import Home from './pages/Home'
import Houses from './pages/Houses'
import House from './pages/House'
import Stays from './pages/Stays'
import Booking from './pages/Booking'
import Bookings from './pages/Bookings'
import Wellness from './pages/Wellness'
import Dining from './pages/Dining'
import Weddings from './pages/Weddings'
import Experiences from './pages/Experiences'
import Offers from './pages/Offers'
import Gallery from './pages/Gallery'
import Journal from './pages/Journal'
import JournalPost from './pages/JournalPost'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/houses" element={<Houses />} />
          <Route path="/houses/:slug" element={<House />} />
          <Route path="/stays" element={<Stays />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/dining" element={<Dining />} />
          <Route path="/weddings" element={<Weddings />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/journal/:slug" element={<JournalPost />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
