import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import BookingStep1 from './pages/BookingStep1'
import BookingStep2 from './pages/BookingStep2'
import BookingStep3New from './pages/BookingStep3New'
import BookingStep4New from './pages/BookingStep4New'
import BookingStep5New from './pages/BookingStep5New'
import MenuPage from './pages/MenuPage'
import AdminLayout from './components/admin/AdminLayout'
import AdminOrdini from './pages/admin/AdminOrdini'
import AdminStatistiche from './pages/admin/AdminStatistiche'
import AdminCalendario from './pages/admin/AdminCalendario'

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />
      <Route path="/prenota/step-1" element={<BookingStep1 />} />
      <Route path="/prenota/step-2" element={<BookingStep2 />} />
      <Route path="/prenota/step-3" element={<BookingStep3New />} />
      <Route path="/prenota/step-4" element={<BookingStep4New />} />
      <Route path="/prenota/step-5" element={<BookingStep5New />} />
      <Route path="/menu" element={<MenuPage />} />
      
      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminOrdini />} />
        <Route path="ordini" element={<AdminOrdini />} />
        <Route path="punti-ritrovo" element={<div className="p-8 text-center text-gray-500">Punti Ritrovo - Coming Soon</div>} />
        <Route path="prodotti" element={<div className="p-8 text-center text-gray-500">Prodotti - Coming Soon</div>} />
        <Route path="statistiche" element={<AdminStatistiche />} />
        <Route path="calendario" element={<AdminCalendario />} />
        <Route path="impostazioni" element={<div className="p-8 text-center text-gray-500">Impostazioni - Coming Soon</div>} />
      </Route>
    </Routes>
  )
}

export default App
