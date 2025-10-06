import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Calendar, ShoppingBag, Users, Star, ChevronDown } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Button from '../components/Button'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { products, reviews, instagramPosts, stats, cities } from '../data/mockData'

const HomePage = () => {
  // Prodotti in evidenza (primi 4)
  const featuredProducts = products.slice(0, 4)
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white overflow-hidden">
        {/* Background Image - More Visible */}
        <div className="absolute inset-0 opacity-50">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=1920&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }} />
        </div>
        
        {/* Subtle Orange Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-transparent to-secondary-500/10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-6 animate-bounce-slow">
              🔥 Oltre 16.000 clienti felici!
            </Badge>
            
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl mb-6 leading-tight">
              Il Pollo Arrosto a Legna
              <span className="block text-primary-100">Più Buono della Puglia</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-primary-50 mb-8 leading-relaxed">
              Dal 1979 portiamo tradizione e qualità direttamente a casa tua. 
              Prenota online e vieni a ritirare il tuo ordine con il balletto del Cavalinho! 💃
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/prenota/step-1">
                <Button size="large" className="w-full sm:w-auto !bg-white !text-primary-600 hover:!bg-gray-100 shadow-lg">
                  Prenota Ora
                  <ArrowRight size={20} />
                </Button>
              </Link>
              <Link to="/menu">
                <Button size="large" variant="ghost" className="w-full sm:w-auto !border-2 !border-white !text-white hover:!bg-white/10 shadow-lg">
                  Vedi Menu
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <ChevronDown size={32} className="text-white/70" />
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-heading font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Come Funziona Section */}
      <section id="come-funziona" className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
              Come Funziona
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Ordinare il miglior pollo della Puglia è semplicissimo. Segui questi 3 step!
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <Card className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin size={32} className="text-primary-600" />
              </div>
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-heading font-bold text-xl">
                1
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                Scegli Punto e Data
              </h3>
              <p className="text-gray-600">
                Seleziona la tua città, la data e il punto di ritrovo più comodo per te
              </p>
            </Card>
            
            {/* Step 2 */}
            <Card className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag size={32} className="text-primary-600" />
              </div>
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-heading font-bold text-xl">
                2
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                Componi il Tuo Ordine
              </h3>
              <p className="text-gray-600">
                Scegli tra polli arrosto, taglieri speciali, carne alla brace e contorni
              </p>
            </Card>
            
            {/* Step 3 */}
            <Card className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar size={32} className="text-primary-600" />
              </div>
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 font-heading font-bold text-xl">
                3
              </div>
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-3">
                Ritira e Balla!
              </h3>
              <p className="text-gray-600">
                Vieni al punto di ritrovo all'orario scelto e balla il Cavalinho con noi! 💃
              </p>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/prenota/step-1">
              <Button size="large">
                Inizia Subito
                <ArrowRight size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Prodotti in Evidenza */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
              I Nostri Prodotti
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Pollo arrosto a legna, taglieri speciali e molto altro. Tutto cotto con amore dal 1979 🍗
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} hover className="group">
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
                </div>
                <h3 className="font-heading font-bold text-lg text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-heading font-bold text-primary-600">
                    €{product.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {product.portions}
                  </span>
                </div>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/menu">
              <Button variant="outline" size="large">
                Vedi Tutto il Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Zone Coperte */}
      <section id="zone" className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
              Zone Coperte
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Consegniamo in tutta la provincia di Foggia e Barletta-Andria-Trani
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            {cities.map((city) => (
              <Card key={city.id} className="text-center">
                <MapPin size={32} className="text-primary-500 mx-auto mb-3" />
                <h3 className="font-heading font-bold text-lg text-gray-900">
                  {city.name}
                </h3>
              </Card>
            ))}
          </div>
          
          <div className="bg-primary-50 border-2 border-primary-200 rounded-lg p-6 text-center">
            <p className="text-gray-700 mb-2">
              <strong>In arrivo:</strong> Bari, Taranto e tutta la Puglia! 🚀
            </p>
            <p className="text-sm text-gray-600">
              Vuoi che arriviamo nella tua città? Scrivici!
            </p>
          </div>
        </div>
      </section>
      
      {/* Social Proof - Reviews */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
              Cosa Dicono i Clienti
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} className="fill-primary-500 text-primary-500" />
              ))}
              <span className="text-lg font-bold text-gray-900 ml-2">4.4/5</span>
              <span className="text-gray-600">(106 recensioni)</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review) => (
              <Card key={review.id}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center font-heading font-bold text-primary-600">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{review.author}</h4>
                    <div className="flex gap-1">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={14} className="fill-primary-500 text-primary-500" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  "{review.text}"
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Instagram Feed */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-4">
              Seguici su Instagram
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              @taxipollo_ilredeipolli
            </p>
            <a 
              href="https://instagram.com/taxipollo_ilredeipolli" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="outline">
                Seguici
              </Button>
            </a>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPosts.map((post) => (
              <a
                key={post.id}
                href="https://instagram.com/taxipollo_ilredeipolli"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-lg"
              >
                <img 
                  src={post.image} 
                  alt={post.caption}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="text-white text-center">
                    <p className="font-bold mb-1">❤️ {post.likes}</p>
                    <p className="text-sm">{post.caption}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      
      {/* Storia */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4">Dal 1979</Badge>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gray-900 mb-6">
                Tre Generazioni di Tradizione
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  La Focacceria Pestilli nasce nel <strong>1979</strong> quando il nonno di Matteo, 
                  che lavorava in un panificio, iniziò a produrre focaccia cotta a legna.
                </p>
                <p>
                  Nel tempo l'offerta si è arricchita con il <strong>pollo arrosto</strong> preparato 
                  secondo la ricetta della nonna, cotto lentamente a legna per una doratura perfetta.
                </p>
                <p>
                  Oggi Matteo ha trasformato il business familiare in un <strong>fenomeno virale</strong>, 
                  consegnando personalmente e ballando il Cavalinho ad ogni punto di ritrovo, 
                  creando momenti di aggregazione e gioia.
                </p>
                <p className="font-bold text-primary-600">
                  Non è solo cibo, è un'esperienza che unisce le persone! 💃
                </p>
              </div>
              <div className="mt-8">
                <Link to="/prenota/step-1">
                  <Button size="large">
                    Unisciti alla Famiglia
                    <ArrowRight size={20} />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Focacceria Pestilli"
                className="rounded-xl shadow-xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary-500 text-white p-6 rounded-lg shadow-xl">
                <div className="text-4xl font-heading font-bold mb-1">45+</div>
                <div className="text-sm">Anni di Tradizione</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Finale */}
      <section className="py-16 sm:py-20 bg-gradient-to-br from-primary-500 to-secondary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl mb-6">
            Pronto a Provare il Miglior Pollo della Puglia?
          </h2>
          <p className="text-lg text-primary-50 mb-8">
            Prenota ora e vieni a ballare il Cavalinho con noi! 🍗💃
          </p>
          <Link to="/prenota/step-1">
            <Button size="large" className="!bg-white !text-primary-600 hover:!bg-gray-100 shadow-xl">
              <span className="font-bold">Prenota Ora</span>
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>
      
      <Footer />
    </div>
  )
}

export default HomePage
