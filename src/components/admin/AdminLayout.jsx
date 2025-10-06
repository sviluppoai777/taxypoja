import { useState } from 'react'
import { Link, useLocation, Outlet } from 'react-router-dom'
import { 
  Menu, X, Bell, User, LogOut, Settings, 
  ClipboardList, MapPin, Package, BarChart3, 
  Calendar, HelpCircle, Smartphone 
} from 'lucide-react'

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  
  const today = new Date().toLocaleDateString('it-IT', { 
    weekday: 'long', 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  })
  
  const navigation = [
    { name: 'Ordini', path: '/admin/ordini', icon: ClipboardList },
    { name: 'Punti Ritrovo', path: '/admin/punti-ritrovo', icon: MapPin },
    { name: 'Prodotti', path: '/admin/prodotti', icon: Package },
    { name: 'Statistiche', path: '/admin/statistiche', icon: BarChart3 },
    { name: 'Calendario', path: '/admin/calendario', icon: Calendar },
    { name: 'Impostazioni', path: '/admin/impostazioni', icon: Settings },
  ]
  
  const isActive = (path) => location.pathname === path
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between h-16 px-4">
          {/* Left: Logo + Menu Button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <Link to="/admin/ordini" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-xl">🍗</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-heading font-bold text-lg text-gray-900">
                  Taxi Pollo Admin
                </h1>
              </div>
            </Link>
          </div>
          
          {/* Center: Date */}
          <div className="hidden md:block text-center">
            <div className="text-sm text-gray-500">Oggi</div>
            <div className="font-medium text-gray-900 capitalize">{today}</div>
          </div>
          
          {/* Right: Notifications + Profile */}
          <div className="flex items-center gap-3">
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="relative group">
              <button className="flex items-center gap-2 p-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                <User size={20} />
                <span className="hidden sm:inline font-medium">Matteo</span>
              </button>
              
              {/* Dropdown */}
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link 
                  to="/admin/impostazioni" 
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Settings size={16} />
                  Impostazioni
                </Link>
                <Link 
                  to="/" 
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 border-t border-gray-100"
                >
                  <LogOut size={16} />
                  Esci
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      {/* Sidebar */}
      <aside className={`
        fixed top-16 left-0 bottom-0 z-20 w-64 bg-gray-900 text-white
        transform transition-transform duration-300 lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <nav className="p-4 space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon
            const active = isActive(item.path)
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-lg
                  transition-colors duration-200
                  ${active 
                    ? 'bg-primary-500 text-white' 
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }
                `}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
          
          <div className="pt-4 mt-4 border-t border-gray-800">
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
            >
              <Smartphone size={20} />
              <span className="font-medium">App Mobile</span>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
            >
              <HelpCircle size={20} />
              <span className="font-medium">Aiuto</span>
            </a>
          </div>
        </nav>
      </aside>
      
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-10 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Main Content */}
      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AdminLayout
