import { create } from 'zustand'

const useBookingStore = create((set, get) => ({
  // Step 1: Selezione
  selectedCity: null,
  selectedDate: null,
  selectedPickupPoint: null,
  
  // Step 2: Prodotti
  cart: [],
  
  // Step 3: Dati cliente
  customerData: {
    name: '',
    phone: '',
    email: '',
    notes: '',
    acceptTerms: false,
    smsReminder: false,
    newsletter: false,
  },
  
  // Step 4: Conferma
  orderConfirmation: null,
  
  // Actions Step 1
  setCity: (city) => set({ selectedCity: city }),
  setDate: (date) => set({ selectedDate: date }),
  setPickupPoint: (point) => set({ selectedPickupPoint: point }),
  
  // Actions Step 2
  addToCart: (product) => {
    const cart = get().cart
    const existingItem = cart.find(item => item.id === product.id)
    
    if (existingItem) {
      set({
        cart: cart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      })
    } else {
      set({
        cart: [...cart, { ...product, quantity: 1 }]
      })
    }
  },
  
  removeFromCart: (productId) => {
    set({
      cart: get().cart.filter(item => item.id !== productId)
    })
  },
  
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId)
    } else {
      set({
        cart: get().cart.map(item =>
          item.id === productId
            ? { ...item, quantity }
            : item
        )
      })
    }
  },
  
  clearCart: () => set({ cart: [] }),
  
  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  },
  
  getCartItemsCount: () => {
    return get().cart.reduce((count, item) => count + item.quantity, 0)
  },
  
  // Actions Step 3
  setCustomerData: (data) => set({ customerData: { ...get().customerData, ...data } }),
  
  // Actions Step 4
  confirmOrder: () => {
    const state = get()
    const orderNumber = `TXP-${new Date().getFullYear()}-${Math.floor(Math.random() * 10000)}`
    
    set({
      orderConfirmation: {
        orderNumber,
        city: state.selectedCity,
        date: state.selectedDate,
        pickupPoint: state.selectedPickupPoint,
        items: state.cart,
        total: state.getCartTotal(),
        customer: state.customerData,
        timestamp: new Date().toISOString(),
      }
    })
    
    return orderNumber
  },
  
  // Reset tutto
  resetBooking: () => set({
    selectedCity: null,
    selectedDate: null,
    selectedPickupPoint: null,
    cart: [],
    customerData: {
      name: '',
      phone: '',
      email: '',
      notes: '',
      acceptTerms: false,
      smsReminder: false,
      newsletter: false,
    },
    orderConfirmation: null,
  }),
}))

export default useBookingStore
