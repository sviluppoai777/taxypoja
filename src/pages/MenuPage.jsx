import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Button from '../components/Button'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { products } from '../data/mockData'
import useBookingStore from '../store/bookingStore'

const MenuPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const addToCart = useBookingStore(state => state.addToCart)
  const [addedProduct, setAddedProduct] = useState(null)
  
  const categories = [
    { id: 'all', label: 'Tutti' },
    { id: 'polli', label: 'Polli e Taglieri' },
    { id: 'carne', label: 'Carne alla Brace' },
    { id: 'contorni', label: 'Contorni' },
    { id: 'focacce', label: 'Focacce' },
  ]
  
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)
  
  const handleAddToCart = (product) => {
    addToCart(product)
    setAddedProduct(product.id)
    setTimeout(() => setAddedProduct(null), 2000)
  }
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-500 to-secondary-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-4xl sm:text-5xl mb-4">
            Il Nostro Menu
          </h1>
          <p className="text-lg text-primary-50 max-w-2xl mx-auto">
            Scopri tutti i nostri prodotti artigianali cotti a legna dal 1979
          </p>
        </div>
      </section>
      
      {/* Category Filters */}
      <section className="sticky top-20 z-30 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`
                  px-6 py-2 rounded-full font-medium text-sm whitespace-nowrap
                  transition-all duration-200
                  ${selectedCategory === cat.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }
                `}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>
      
      {/* Products Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} hover className="group flex flex-col">
                <div className="relative mb-4 overflow-hidden rounded-lg">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.badge && (
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary">{product.badge}</Badge>
                    </div>
                  )}
                  {product.customizable && (
                    <div className="absolute top-2 left-2">
                      <Badge variant="info">Personalizzabile</Badge>
                    </div>
                  )}
                </div>
                
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">
                  {product.name}
                </h3>
                
                <p className="text-sm text-gray-600 mb-3 flex-1">
                  {product.description}
                </p>
                
                <div className="text-xs text-gray-500 mb-3">
                  <span className="font-medium">Porzioni:</span> {product.portions}
                  {product.allergens.length > 0 && (
                    <span className="block mt-1">
                      <span className="font-medium">Allergeni:</span> {product.allergens.join(', ')}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <span className="text-2xl font-heading font-bold text-primary-600">
                    €{product.price.toFixed(2)}
                  </span>
                  <Button
                    size="small"
                    onClick={() => handleAddToCart(product)}
                    disabled={addedProduct === product.id}
                  >
                    {addedProduct === product.id ? '✓ Aggiunto' : '+ Aggiungi'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Nessun prodotto trovato in questa categoria</p>
            </div>
          )}
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">
            Hai Scelto i Tuoi Prodotti?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Procedi con la prenotazione e scegli dove ritirare il tuo ordine!
          </p>
          <Link to="/prenota/step-1">
            <Button size="large">
              Vai alla Prenotazione
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default MenuPage
