import { useState, useMemo } from 'react'
import UpsellTagliereBox from './UpsellTagliereBox'
import CrossSellBox from './CrossSellBox'
import ComboPopulareBox from './ComboPopulareBox'
import { products } from '../../data/mockData'

// Logica per determinare il tier del tagliere
const getTagliereTier = (cart) => {
  const tagliere = cart.find(item => item.category === 'polli' && item.name.toLowerCase().includes('tagliere'))
  if (!tagliere) return 'none'
  
  if (tagliere.price <= 12) return 'small'
  if (tagliere.price <= 22) return 'medium'
  if (tagliere.price <= 35) return 'large'
  return 'xlarge'
}

// Combo Popolari Predefiniti
const COMBO_POPOLARI = [
  {
    id: 'combo-famiglia',
    name: 'Festa in Famiglia',
    description: 'Perfetto per 4-5 persone - Il combo più venduto!',
    products: [
      { name: 'Tagliere €30', quantity: 1, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&q=80' },
      { name: 'Birra Moretti 66cl', quantity: 2, image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&q=80' },
      { name: 'Focaccia Tradizionale', quantity: 2, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80' }
    ],
    regularPrice: 42,
    comboPrice: 38,
    ordersToday: 23,
    minCartValue: 15
  },
  {
    id: 'combo-coppia',
    name: 'Serata Romantica',
    description: 'Per 2 persone - Cena perfetta!',
    products: [
      { name: 'Tagliere €20', quantity: 1, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&q=80' },
      { name: 'Vino Rosso', quantity: 1, image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&q=80' },
      { name: 'Focaccia', quantity: 1, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80' }
    ],
    regularPrice: 29,
    comboPrice: 25,
    ordersToday: 18,
    minCartValue: 0
  },
  {
    id: 'combo-party',
    name: 'Party XL',
    description: 'Per 6+ persone - Festa assicurata!',
    products: [
      { name: 'Tagliere €50', quantity: 1, image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&q=80' },
      { name: 'Birra', quantity: 4, image: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400&q=80' },
      { name: 'Focaccia', quantity: 3, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80' },
      { name: 'Patatine', quantity: 2, image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80' }
    ],
    regularPrice: 70,
    comboPrice: 62,
    ordersToday: 12,
    minCartValue: 30
  }
]

// Percorsi di upgrade taglieri
const TAGLIERE_UPGRADES = {
  'small': {
    nextProducts: ['tagliere-20', 'tagliere-25'],
    highlights: ['+ 1 Pollo Intero', '+ Salsicce e Spiedini', '+ Würstel'],
    socialProof: '65% sceglie il Tagliere da €20'
  },
  'medium': {
    nextProducts: ['tagliere-30', 'tagliere-40'],
    highlights: ['+ 1 Coscia Extra', '+ 2 Zampine', '+ 2 Spiedoni'],
    socialProof: '43% fa l\'upgrade al €30'
  },
  'large': {
    nextProducts: ['tagliere-50'],
    highlights: ['+ Doppie porzioni', '+ Rollè di pollo', '+ Perfetto per 6+ persone'],
    socialProof: 'Il tagliere premium più scelto'
  }
}

const SuggestionEngine = ({ cart, onAddItem, onUpgrade, pickupPoint }) => {
  const [dismissedIds, setDismissedIds] = useState([])
  
  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  }, [cart])
  
  const hasBevande = useMemo(() => {
    return cart.some(item => item.category === 'bevande')
  }, [cart])
  
  const hasFocacce = useMemo(() => {
    return cart.some(item => item.category === 'focacce')
  }, [cart])
  
  const tagliereTier = useMemo(() => getTagliereTier(cart), [cart])
  
  // Genera suggerimenti in base alla logica
  const suggestions = useMemo(() => {
    const sugg = []
    
    // 1. COMBO POPOLARE (priorità altissima se carrello è ancora piccolo)
    if (cartTotal >= 10 && cartTotal < 35 && !dismissedIds.includes('combo-popolare')) {
      // Trova il combo più adatto in base al valore carrello
      const suitableCombo = COMBO_POPOLARI.find(combo => cartTotal >= combo.minCartValue)
      if (suitableCombo) {
        sugg.push({
          id: 'combo-popolare',
          priority: 95,
          type: 'combo-popolare',
          data: { combo: suitableCombo }
        })
      }
    }
    
    // 2. THRESHOLD PUSH (priorità massima se vicino a €40)
    if (cartTotal >= 35 && cartTotal < 40 && !dismissedIds.includes('threshold-40')) {
      sugg.push({
        id: 'threshold-40',
        priority: 100,
        type: 'threshold'
      })
    }
    
    // 3. UPSELL TAGLIERE
    if (tagliereTier !== 'none' && tagliereTier !== 'xlarge' && !dismissedIds.includes('upsell-tagliere')) {
      const currentTagliere = cart.find(item => item.category === 'polli' && item.name.toLowerCase().includes('tagliere'))
      const upgradeInfo = TAGLIERE_UPGRADES[tagliereTier]
      
      if (currentTagliere && upgradeInfo) {
        // Trova il prodotto successivo nel nostro catalogo
        const nextTagliereId = upgradeInfo.nextProducts[0]
        const nextTagliere = products.find(p => 
          p.category === 'polli' && 
          p.name.toLowerCase().includes('tagliere') &&
          p.price > currentTagliere.price
        )
        
        if (nextTagliere) {
          sugg.push({
            id: 'upsell-tagliere',
            priority: 90,
            type: 'upsell',
            data: {
              currentTagliere,
              nextTagliere,
              delta: nextTagliere.price - currentTagliere.price,
              highlights: upgradeInfo.highlights,
              socialProof: upgradeInfo.socialProof
            }
          })
        }
      }
    }
    
    // 4. CROSS-SELL BEVANDE
    if (!hasBevande && cart.length > 0 && !dismissedIds.includes('cross-bevande')) {
      const bevandeProducts = products.filter(p => p.category === 'bevande').slice(0, 3)
      if (bevandeProducts.length > 0) {
        sugg.push({
          id: 'cross-bevande',
          priority: 70,
          type: 'cross-sell',
          data: {
            title: 'Cosa Metti nel Bicchiere?',
            subtitle: 'Il Pollo Chiama, la Birra Risponde',
            icon: '🥤',
            products: bevandeProducts,
            socialProof: 'Il 78% ordina almeno 1 bevanda',
            bgGradient: 'from-blue-50 to-cyan-50',
            borderColor: 'border-blue-300'
          }
        })
      }
    }
    
    // 5. CROSS-SELL FOCACCE
    if (!hasFocacce && cartTotal > 20 && !dismissedIds.includes('cross-focacce')) {
      const focacceProducts = products.filter(p => p.category === 'focacce').slice(0, 3)
      if (focacceProducts.length > 0) {
        sugg.push({
          id: 'cross-focacce',
          priority: 60,
          type: 'cross-sell',
          data: {
            title: 'Il Tocco Finale',
            subtitle: 'Le Nostre Focacce dal 1979',
            icon: '🍞',
            products: focacceProducts,
            socialProof: '13 persone al tuo punto le hanno aggiunte',
            bgGradient: 'from-orange-50 to-amber-50',
            borderColor: 'border-orange-300'
          }
        })
      }
    }
    
    // 6. SOCIAL PROOF RIMOSSO - I combo appaiono direttamente
    
    // Ordina per priorità e prendi i primi 3
    return sugg.sort((a, b) => b.priority - a.priority).slice(0, 3)
  }, [cart, cartTotal, hasBevande, hasFocacce, tagliereTier, dismissedIds, pickupPoint])
  
  const handleDismiss = (id) => {
    setDismissedIds(prev => [...prev, id])
  }
  
  if (suggestions.length === 0) {
    return (
      <div className="text-center py-8 bg-green-50 border-2 border-green-200 rounded-lg">
        <div className="text-4xl mb-2">🎉</div>
        <p className="font-heading font-bold text-gray-900">
          Hai già tutto quello che ti serve!
        </p>
        <p className="text-sm text-gray-600 mt-1">
          Il tuo ordine è perfetto
        </p>
      </div>
    )
  }
  
  return (
    <div className="space-y-4">
      <h3 className="font-heading font-bold text-lg text-gray-900 flex items-center gap-2">
        <span className="text-2xl">💡</span>
        Suggerimenti per Te
      </h3>
      
      {suggestions.map((suggestion) => {
        switch (suggestion.type) {
          case 'combo-popolare':
            return (
              <ComboPopulareBox
                key={suggestion.id}
                combo={suggestion.data.combo}
                onAddCombo={() => {
                  // Aggiungi tutti i prodotti del combo
                  const combo = suggestion.data.combo
                  combo.products.forEach(comboProduct => {
                    // Cerca il prodotto reale nel catalogo
                    const realProduct = products.find(p => 
                      p.name.toLowerCase().includes(comboProduct.name.toLowerCase().split(' ')[0])
                    )
                    if (realProduct) {
                      for (let i = 0; i < comboProduct.quantity; i++) {
                        onAddItem(realProduct)
                      }
                    }
                  })
                  handleDismiss(suggestion.id)
                }}
                onDismiss={() => handleDismiss(suggestion.id)}
              />
            )
          
          case 'upsell':
            return (
              <UpsellTagliereBox
                key={suggestion.id}
                {...suggestion.data}
                onUpgrade={() => {
                  onUpgrade(suggestion.data.currentTagliere, suggestion.data.nextTagliere)
                  handleDismiss(suggestion.id)
                }}
                onDismiss={() => handleDismiss(suggestion.id)}
              />
            )
          
          case 'cross-sell':
            return (
              <CrossSellBox
                key={suggestion.id}
                {...suggestion.data}
                onAddProduct={(product) => {
                  onAddItem(product)
                }}
                onDismiss={() => handleDismiss(suggestion.id)}
              />
            )
          
          case 'social-proof':
            // RIMOSSO - Non più utilizzato
            return null
          
          default:
            return null
        }
      })}
    </div>
  )
}

export default SuggestionEngine
