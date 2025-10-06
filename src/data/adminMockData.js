import { products, pickupPoints } from './mockData'

// Helper per generare date realistiche
const today = new Date()
const getDateString = (daysOffset = 0) => {
  const date = new Date(today)
  date.setDate(date.getDate() + daysOffset)
  return date.toISOString().split('T')[0]
}

// 🧑‍💼 ORDINI MOCKATI (80 ordini)
export const adminOrders = [
  // OGGI - Andria Piazza Repubblica (19:30-20:00) - 15 ordini
  {
    id: 142,
    orderNumber: 'TXP-2025-00142',
    customerName: 'Mario Rossi',
    customerPhone: '+39 346 893 7707',
    customerEmail: 'mario.rossi@email.com',
    customerNotes: 'Senza aglio nelle polpette, per favore. Grazie!',
    pickupPointId: 'and-1',
    pickupDate: getDateString(0),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 2, unitPrice: 12.00, totalPrice: 24.00 },
      { productId: 'tagliere-1', productName: 'Tagliere Completo', quantity: 1, unitPrice: 28.00, totalPrice: 28.00, notes: 'Custom: senza aglio' },
      { productId: 'focaccia-1', productName: 'Focaccia Classica', quantity: 1, unitPrice: 3.00, totalPrice: 3.00 },
    ],
    subtotal: 55.00,
    total: 55.00,
    status: 'preparing',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: true,
    newsletterOptIn: false,
    createdAt: getDateString(-1) + 'T15:23:00',
    updatedAt: getDateString(0) + 'T17:45:00',
  },
  {
    id: 143,
    orderNumber: 'TXP-2025-00143',
    customerName: 'Laura Bianchi',
    customerPhone: '+39 333 987 6543',
    customerEmail: 'laura.b@email.com',
    customerNotes: null,
    pickupPointId: 'and-1',
    pickupDate: getDateString(0),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'tagliere-2', productName: 'Tagliere Famiglia', quantity: 1, unitPrice: 55.00, totalPrice: 55.00 },
    ],
    subtotal: 55.00,
    total: 55.00,
    status: 'ready',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: true,
    newsletterOptIn: true,
    createdAt: getDateString(-1) + 'T16:45:00',
    updatedAt: getDateString(0) + 'T18:30:00',
  },
  {
    id: 144,
    orderNumber: 'TXP-2025-00144',
    customerName: 'Giuseppe Verdi',
    customerPhone: '+39 320 456 7890',
    customerEmail: 'g.verdi@email.com',
    customerNotes: null,
    pickupPointId: 'and-1',
    pickupDate: getDateString(0),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 3, unitPrice: 12.00, totalPrice: 36.00 },
      { productId: 'contorno-1', productName: 'Patate al Forno', quantity: 2, unitPrice: 5.00, totalPrice: 10.00 },
    ],
    subtotal: 46.00,
    total: 46.00,
    status: 'preparing',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: false,
    newsletterOptIn: false,
    createdAt: getDateString(-1) + 'T14:12:00',
    updatedAt: getDateString(0) + 'T17:00:00',
  },
  {
    id: 145,
    orderNumber: 'TXP-2025-00145',
    customerName: 'Anna Martini',
    customerPhone: '+39 347 123 4567',
    customerEmail: 'anna.m@email.com',
    customerNotes: null,
    pickupPointId: 'and-1',
    pickupDate: getDateString(0),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 1, unitPrice: 12.00, totalPrice: 12.00 },
      { productId: 'carne-1', productName: 'Salsicce di Norcia', quantity: 1, unitPrice: 8.00, totalPrice: 8.00 },
      { productId: 'focaccia-1', productName: 'Focaccia Classica', quantity: 2, unitPrice: 3.00, totalPrice: 6.00 },
    ],
    subtotal: 26.00,
    total: 26.00,
    status: 'ready',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: true,
    newsletterOptIn: false,
    createdAt: getDateString(-1) + 'T18:30:00',
    updatedAt: getDateString(0) + 'T18:15:00',
  },
  {
    id: 146,
    orderNumber: 'TXP-2025-00146',
    customerName: 'Paolo Totti',
    customerPhone: '+39 338 765 4321',
    customerEmail: 'p.totti@email.com',
    customerNotes: 'Chiamare 10 minuti prima',
    pickupPointId: 'and-1',
    pickupDate: getDateString(0),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'tagliere-1', productName: 'Tagliere Completo', quantity: 2, unitPrice: 28.00, totalPrice: 56.00 },
    ],
    subtotal: 56.00,
    total: 56.00,
    status: 'pending',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: true,
    newsletterOptIn: true,
    createdAt: getDateString(0) + 'T12:45:00',
    updatedAt: getDateString(0) + 'T12:45:00',
  },
  // Aggiungi altri 10 ordini per and-1 (19:30-20:00)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 147 + i,
    orderNumber: `TXP-2025-00${147 + i}`,
    customerName: `Cliente ${147 + i}`,
    customerPhone: `+39 33${i} 123 456${i}`,
    customerEmail: `cliente${147 + i}@email.com`,
    customerNotes: null,
    pickupPointId: 'and-1',
    pickupDate: getDateString(0),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 1 + (i % 3), unitPrice: 12.00, totalPrice: 12.00 * (1 + (i % 3)) },
    ],
    subtotal: 12.00 * (1 + (i % 3)),
    total: 12.00 * (1 + (i % 3)),
    status: ['pending', 'preparing', 'ready'][i % 3],
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: i % 2 === 0,
    newsletterOptIn: i % 3 === 0,
    createdAt: getDateString(-1) + `T${10 + i}:00:00`,
    updatedAt: getDateString(0) + `T${15 + (i % 5)}:00:00`,
  })),

  // OGGI - Andria Centro Commerciale (20:15-20:45) - 8 ordini
  ...Array.from({ length: 8 }, (_, i) => ({
    id: 157 + i,
    orderNumber: `TXP-2025-00${157 + i}`,
    customerName: `Cliente CC ${i + 1}`,
    customerPhone: `+39 34${i} 987 654${i}`,
    customerEmail: `cliente.cc${i + 1}@email.com`,
    customerNotes: null,
    pickupPointId: 'and-2',
    pickupDate: getDateString(0),
    pickupTimeStart: '20:15',
    pickupTimeEnd: '20:45',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 1, unitPrice: 12.00, totalPrice: 12.00 },
      { productId: 'contorno-1', productName: 'Patate al Forno', quantity: 1, unitPrice: 5.00, totalPrice: 5.00 },
    ],
    subtotal: 17.00,
    total: 17.00,
    status: ['pending', 'preparing'][i % 2],
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: true,
    newsletterOptIn: false,
    createdAt: getDateString(0) + `T${9 + i}:30:00`,
    updatedAt: getDateString(0) + `T${9 + i}:30:00`,
  })),

  // OGGI - Barletta Piazza Castello (19:15-19:45) - 12 ordini
  ...Array.from({ length: 12 }, (_, i) => ({
    id: 165 + i,
    orderNumber: `TXP-2025-00${165 + i}`,
    customerName: `Cliente Barletta ${i + 1}`,
    customerPhone: `+39 32${i} 111 222${i}`,
    customerEmail: `barletta${i + 1}@email.com`,
    customerNotes: null,
    pickupPointId: 'bar-1',
    pickupDate: getDateString(0),
    pickupTimeStart: '19:15',
    pickupTimeEnd: '19:45',
    items: [
      { productId: 'tagliere-1', productName: 'Tagliere Completo', quantity: 1, unitPrice: 28.00, totalPrice: 28.00 },
    ],
    subtotal: 28.00,
    total: 28.00,
    status: ['pending', 'preparing', 'ready'][i % 3],
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: i % 2 === 0,
    newsletterOptIn: false,
    createdAt: getDateString(-1) + `T${12 + (i % 8)}:00:00`,
    updatedAt: getDateString(0) + `T${16 + (i % 4)}:00:00`,
  })),

  // OGGI - Barletta Lungomare (20:00-20:30) - 7 ordini
  ...Array.from({ length: 7 }, (_, i) => ({
    id: 177 + i,
    orderNumber: `TXP-2025-00${177 + i}`,
    customerName: `Cliente Lungomare ${i + 1}`,
    customerPhone: `+39 33${i} 444 555${i}`,
    customerEmail: `lungomare${i + 1}@email.com`,
    customerNotes: null,
    pickupPointId: 'bar-2',
    pickupDate: getDateString(0),
    pickupTimeStart: '20:00',
    pickupTimeEnd: '20:30',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 2, unitPrice: 12.00, totalPrice: 24.00 },
    ],
    subtotal: 24.00,
    total: 24.00,
    status: 'pending',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: true,
    newsletterOptIn: false,
    createdAt: getDateString(0) + `T${10 + i}:00:00`,
    updatedAt: getDateString(0) + `T${10 + i}:00:00`,
  })),

  // OGGI - Foggia Piazza Cavour (19:30-20:00) - 5 ordini
  ...Array.from({ length: 5 }, (_, i) => ({
    id: 184 + i,
    orderNumber: `TXP-2025-00${184 + i}`,
    customerName: `Cliente Foggia ${i + 1}`,
    customerPhone: `+39 34${i} 777 888${i}`,
    customerEmail: `foggia${i + 1}@email.com`,
    customerNotes: null,
    pickupPointId: 'fog-1',
    pickupDate: getDateString(0),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 1, unitPrice: 12.00, totalPrice: 12.00 },
      { productId: 'focaccia-1', productName: 'Focaccia Classica', quantity: 1, unitPrice: 3.00, totalPrice: 3.00 },
    ],
    subtotal: 15.00,
    total: 15.00,
    status: ['pending', 'preparing'][i % 2],
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: false,
    newsletterOptIn: false,
    createdAt: getDateString(0) + `T${11 + i}:00:00`,
    updatedAt: getDateString(0) + `T${11 + i}:00:00`,
  })),

  // DOMANI - Vari punti (15 ordini)
  ...Array.from({ length: 15 }, (_, i) => ({
    id: 189 + i,
    orderNumber: `TXP-2025-00${189 + i}`,
    customerName: `Cliente Domani ${i + 1}`,
    customerPhone: `+39 32${i} 999 000${i}`,
    customerEmail: `domani${i + 1}@email.com`,
    customerNotes: null,
    pickupPointId: ['and-1', 'bar-1', 'fog-1'][i % 3],
    pickupDate: getDateString(1),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 1, unitPrice: 12.00, totalPrice: 12.00 },
    ],
    subtotal: 12.00,
    total: 12.00,
    status: 'pending',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    smsReminderRequested: true,
    newsletterOptIn: false,
    createdAt: getDateString(0) + `T${14 + (i % 6)}:00:00`,
    updatedAt: getDateString(0) + `T${14 + (i % 6)}:00:00`,
  })),

  // ORDINI COMPLETATI IERI (10 ordini)
  ...Array.from({ length: 10 }, (_, i) => ({
    id: 204 + i,
    orderNumber: `TXP-2025-00${204 + i}`,
    customerName: `Cliente Ieri ${i + 1}`,
    customerPhone: `+39 33${i} 222 333${i}`,
    customerEmail: `ieri${i + 1}@email.com`,
    customerNotes: null,
    pickupPointId: ['and-1', 'bar-1'][i % 2],
    pickupDate: getDateString(-1),
    pickupTimeStart: '19:30',
    pickupTimeEnd: '20:00',
    items: [
      { productId: 'pollo-1', productName: 'Pollo Arrosto Classico', quantity: 1 + (i % 2), unitPrice: 12.00, totalPrice: 12.00 * (1 + (i % 2)) },
    ],
    subtotal: 12.00 * (1 + (i % 2)),
    total: 12.00 * (1 + (i % 2)),
    status: 'completed',
    paymentMethod: 'cash',
    paymentStatus: 'paid',
    smsReminderRequested: true,
    newsletterOptIn: false,
    createdAt: getDateString(-2) + `T${10 + i}:00:00`,
    updatedAt: getDateString(-1) + 'T21:30:00',
  })),
]

// 📊 STATISTICHE MOCKATE
export const adminStats = {
  today: {
    date: getDateString(0),
    orders: adminOrders.filter(o => o.pickupDate === getDateString(0)).length,
    revenue: adminOrders
      .filter(o => o.pickupDate === getDateString(0))
      .reduce((sum, o) => sum + o.total, 0),
    completed: adminOrders.filter(o => o.pickupDate === getDateString(0) && o.status === 'completed').length,
    pending: adminOrders.filter(o => o.pickupDate === getDateString(0) && ['pending', 'preparing'].includes(o.status)).length,
    ready: adminOrders.filter(o => o.pickupDate === getDateString(0) && o.status === 'ready').length,
  },
  
  yesterday: {
    orders: 40,
    revenue: 567.00,
  },
  
  month: {
    orders: 347,
    revenue: 15680.00,
    avgRating: 4.7,
    trend: {
      ordersPercent: +23,
      revenuePercent: +18,
    }
  },
  
  topProducts: [
    { name: 'Pollo Arrosto Classico', count: 234, revenue: 2808.00 },
    { name: 'Tagliere Completo', count: 187, revenue: 5236.00 },
    { name: 'Tagliere Famiglia', count: 156, revenue: 8580.00 },
    { name: 'Focaccia Classica', count: 123, revenue: 369.00 },
    { name: 'Salsicce di Norcia', count: 98, revenue: 784.00 },
  ],
  
  salesByCity: [
    { city: 'Cerignola', percentage: 40, orders: 139, revenue: 6272.00 },
    { city: 'Andria', percentage: 25, orders: 87, revenue: 3920.00 },
    { city: 'Barletta', percentage: 20, orders: 69, revenue: 3136.00 },
    { city: 'Foggia', percentage: 10, orders: 35, revenue: 1568.00 },
    { city: 'Manfredonia', percentage: 5, orders: 17, revenue: 784.00 },
  ],
  
  // Ultimi 14 giorni
  ordersTimeSeries: Array.from({ length: 14 }, (_, i) => ({
    date: getDateString(-13 + i),
    orders: 20 + Math.floor(Math.random() * 30),
    revenue: 300 + Math.floor(Math.random() * 500),
  })),
  
  // Heatmap orari (giorni settimana x fasce orarie)
  peakHoursHeatmap: {
    'Lunedì': { '18h': 5, '19h': 25, '20h': 30, '21h': 15, '22h': 5 },
    'Martedì': { '18h': 3, '19h': 20, '20h': 28, '21h': 18, '22h': 8 },
    'Mercoledì': { '18h': 2, '19h': 15, '20h': 22, '21h': 12, '22h': 4 },
    'Giovedì': { '18h': 6, '19h': 28, '20h': 32, '21h': 16, '22h': 6 },
    'Venerdì': { '18h': 4, '19h': 22, '20h': 35, '21h': 25, '22h': 12 },
    'Sabato': { '18h': 8, '19h': 30, '20h': 38, '21h': 28, '22h': 10 },
    'Domenica': { '18h': 2, '19h': 12, '20h': 18, '21h': 10, '22h': 3 },
  },
  
  topCustomers: [
    { name: 'Mario Rossi', orders: 8, total: 576.00 },
    { name: 'Laura Bianchi', orders: 7, total: 490.00 },
    { name: 'Giuseppe Verdi', orders: 6, total: 432.00 },
    { name: 'Anna Martini', orders: 5, total: 375.00 },
    { name: 'Paolo Totti', orders: 5, total: 360.00 },
    { name: 'Francesca Neri', orders: 4, total: 288.00 },
    { name: 'Luca Ferrari', orders: 4, total: 276.00 },
    { name: 'Sofia Romano', orders: 3, total: 225.00 },
    { name: 'Marco Colombo', orders: 3, total: 216.00 },
    { name: 'Giulia Ricci', orders: 3, total: 198.00 },
  ],
}

// 📅 CALENDARIO MOCKATO (prossime 4 settimane)
export const adminCalendar = Array.from({ length: 28 }, (_, i) => {
  const date = getDateString(i)
  const dayOfWeek = new Date(date).getDay()
  
  // Nessuna consegna domenica
  if (dayOfWeek === 0) {
    return { date, cities: [], totalOrders: 0, totalRevenue: 0 }
  }
  
  // Più ordini venerdì/sabato
  const baseOrders = dayOfWeek === 5 || dayOfWeek === 6 ? 50 : 35
  const orders = baseOrders + Math.floor(Math.random() * 20)
  
  return {
    date,
    cities: ['Andria', 'Barletta', 'Foggia'].slice(0, 1 + (i % 3)),
    totalOrders: orders,
    totalRevenue: orders * 15 + Math.floor(Math.random() * 200),
  }
})

// Helper functions
export const getOrdersByDate = (date) => {
  return adminOrders.filter(o => o.pickupDate === date)
}

export const getOrdersByPickupPoint = (pickupPointId, date) => {
  return adminOrders.filter(o => o.pickupPointId === pickupPointId && o.pickupDate === date)
}

export const getOrdersByStatus = (status) => {
  return adminOrders.filter(o => o.status === status)
}

export const getTodayOrders = () => {
  return getOrdersByDate(getDateString(0))
}

export const getOrderById = (id) => {
  return adminOrders.find(o => o.id === id)
}

// Calcola totali preparazione per punto ritrovo
export const getPreparationList = (pickupPointId, date) => {
  const orders = getOrdersByPickupPoint(pickupPointId, date)
  
  const productTotals = {}
  
  orders.forEach(order => {
    order.items.forEach(item => {
      if (!productTotals[item.productName]) {
        productTotals[item.productName] = {
          name: item.productName,
          quantity: 0,
          category: item.productId.split('-')[0], // pollo, carne, contorno, focaccia
        }
      }
      productTotals[item.productName].quantity += item.quantity
    })
  })
  
  return {
    orders,
    productTotals: Object.values(productTotals),
    totalRevenue: orders.reduce((sum, o) => sum + o.total, 0),
  }
}
