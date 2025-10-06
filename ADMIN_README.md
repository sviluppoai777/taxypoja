# 🔐 Dashboard Admin - Taxi Pollo

## 📋 Fase 2 Completata

**Dashboard amministrativa** per la gestione ordini e operazioni quotidiane di Taxi Pollo.

---

## 🚀 Accesso Dashboard

### URL
```
http://localhost:5173/admin
```

### Pagine Disponibili

| Pagina | URL | Status |
|--------|-----|--------|
| **Ordini** | `/admin/ordini` | ✅ Completa |
| **Statistiche** | `/admin/statistiche` | ✅ Completa |
| **Calendario** | `/admin/calendario` | ✅ Completa |
| Punti Ritrovo | `/admin/punti-ritrovo` | 🚧 Coming Soon |
| Prodotti | `/admin/prodotti` | 🚧 Coming Soon |
| Impostazioni | `/admin/impostazioni` | 🚧 Coming Soon |

---

## ✨ Features Implementate

### 📦 Vista Ordini (`/admin/ordini`)

**Funzionalità**:
- ✅ KPI Cards (Ordini, Incasso, Completati, In Attesa)
- ✅ Filtri per data, città, stato
- ✅ Ricerca per ordine/cliente/telefono
- ✅ Raggruppamento per punto ritrovo
- ✅ Progress bar preparazione per punto
- ✅ Cambio stato ordine (dropdown)
- ✅ Dettaglio ordine completo (modal)
- ✅ Azioni rapide (chiama, email, WhatsApp)
- ✅ Export lista preparazione (mockato)
- ✅ Navigazione Google Maps

**Dati Mockati**:
- 80+ ordini distribuiti su oggi/domani/ieri
- Stati: pending, preparing, ready, completed, cancelled
- 5 punti ritrovo attivi oggi
- Totale incasso: ~€687

### 📊 Vista Statistiche (`/admin/statistiche`)

**Funzionalità**:
- ✅ KPI mensili (Ordini, Incasso, Rating)
- ✅ Grafico andamento ordini (14 giorni)
- ✅ Top 5 prodotti più venduti
- ✅ Vendite per città (percentuali)
- ✅ Top 10 clienti del mese
- ✅ Heatmap orari picco (giorni × ore)

**Metriche**:
- Ordini mese: 347 (+23%)
- Incasso mese: €15,680 (+18%)
- Rating medio: 4.7/5

### 📅 Vista Calendario (`/admin/calendario`)

**Funzionalità**:
- ✅ Calendario mensile interattivo
- ✅ Visualizzazione ordini per giorno
- ✅ Dettaglio giorno selezionato
- ✅ Timeline consegne
- ✅ Riepilogo per punto ritrovo
- ✅ Evidenziazione oggi
- ✅ Giorni passati disabilitati

**Dati**:
- 28 giorni mockati
- Pattern realistico (più ordini ven/sab)
- Nessuna consegna domenica

---

## 🎨 Design System Admin

### Colori Stati Ordine

```css
--status-pending:    #F59E0B  /* Giallo - Ricevuto */
--status-preparing:  #3B82F6  /* Blu - In Preparazione */
--status-ready:      #10B981  /* Verde - Pronto */
--status-completed:  #6B7280  /* Grigio - Ritirato */
--status-cancelled:  #EF4444  /* Rosso - Annullato */
```

### Layout

**Sidebar**:
- Background: `#111827` (gray-900)
- Active: Primary-500
- Width: 256px (desktop)
- Collassabile su mobile

**Header**:
- Height: 64px
- Fixed top
- Shadow-sm

**Main Content**:
- Padding: 32px (desktop), 16px (mobile)
- Max-width: Nessun limite
- Background: gray-50

---

## 🗂️ Struttura File

```
src/
├── components/admin/
│   ├── AdminLayout.jsx       ← Layout master con sidebar
│   ├── KPICard.jsx           ← Card metriche
│   ├── StatusBadge.jsx       ← Badge stati ordine
│   └── OrderCard.jsx         ← Card ordine singolo
│
├── pages/admin/
│   ├── AdminOrdini.jsx       ← Vista ordini
│   ├── AdminStatistiche.jsx  ← Dashboard statistiche
│   └── AdminCalendario.jsx   ← Calendario consegne
│
└── data/
    └── adminMockData.js      ← Dati mockati admin
```

---

## 📊 Dati Mockati

### Ordini (`adminOrders`)
```javascript
{
  id: 142,
  orderNumber: 'TXP-2025-00142',
  customerName: 'Mario Rossi',
  customerPhone: '+39 346 893 7707',
  customerEmail: 'mario.rossi@email.com',
  pickupPointId: 'and-1',
  pickupDate: '2025-01-15',
  items: [...],
  total: 55.00,
  status: 'preparing',
  paymentMethod: 'cash',
  // ...
}
```

**Distribuzione Stati**:
- Pending: ~10%
- Preparing: ~30%
- Ready: ~45%
- Completed: ~10%
- Cancelled: ~5%

### Statistiche (`adminStats`)
```javascript
{
  today: { orders, revenue, completed, pending },
  month: { orders, revenue, avgRating, trend },
  topProducts: [...],
  salesByCity: [...],
  ordersTimeSeries: [...],
  peakHoursHeatmap: {...},
  topCustomers: [...]
}
```

### Helper Functions
```javascript
getTodayOrders()
getOrdersByDate(date)
getOrdersByPickupPoint(pointId, date)
getOrdersByStatus(status)
getPreparationList(pointId, date)
```

---

## 🎯 User Flow Matteo

### Mattina (Pianificazione)
1. Apre `/admin/ordini`
2. Vede KPI giornata
3. Espande punti ritrovo
4. Click "Esporta Lista"
5. Stampa lista preparazione
6. Va in cucina

### Durante Consegne (Mobile)
1. Apre `/admin/ordini` su smartphone
2. Filtra per punto ritrovo corrente
3. Vede ordini espansi
4. Segna ordini come "Ritirato"
5. Chiama clienti se necessario

### Sera (Chiusura)
1. Apre `/admin/statistiche`
2. Verifica incasso giornata
3. Controlla prodotti più venduti
4. Pianifica domani su `/admin/calendario`

---

## 📱 Mobile Responsive

### Breakpoints
- Mobile: `< 768px`
- Tablet: `768px - 1024px`
- Desktop: `> 1024px`

### Ottimizzazioni Mobile
- ✅ Sidebar collassa in hamburger menu
- ✅ KPI cards 2 colonne
- ✅ Tabelle scrollabili orizzontalmente
- ✅ Touch targets >44px
- ✅ Font sizes adattati
- ✅ Spacing ridotto

---

## 🔧 Funzionalità Mockate

Queste funzionalità mostrano UI ma non hanno backend:

- **Cambio stato ordine**: Alert invece di API call
- **Export PDF**: Alert "Anteprima PDF"
- **Chiamate/Email**: Link `tel:` e `mailto:` funzionanti
- **WhatsApp**: Link `wa.me` funzionante
- **Google Maps**: Link funzionante
- **Filtri**: Funzionano su dati mockati
- **Ricerca**: Funziona su dati mockati

---

## 🚀 Prossimi Step (Fase 3)

### Backend Integration
- [ ] Connessione Supabase
- [ ] API ordini real-time
- [ ] Autenticazione admin
- [ ] Persistenza cambio stato
- [ ] Export PDF reale

### Pagine Mancanti
- [ ] Gestione Punti Ritrovo (CRUD)
- [ ] Gestione Prodotti (CRUD)
- [ ] Impostazioni business
- [ ] Notifiche push

### Features Avanzate
- [ ] Notifiche nuovi ordini
- [ ] Chat con clienti
- [ ] Ottimizzazione percorso
- [ ] Report Excel export
- [ ] Email automatiche

---

## 🧪 Testing

### Test Manuale

**Vista Ordini**:
```bash
1. Apri /admin/ordini
2. Verifica KPI cards
3. Prova filtri (data, città, stato)
4. Cerca ordine per numero/nome
5. Espandi punto ritrovo
6. Cambia stato ordine
7. Apri dettaglio ordine
8. Prova azioni (chiama, email)
9. Click "Esporta Lista"
```

**Vista Statistiche**:
```bash
1. Apri /admin/statistiche
2. Verifica KPI mensili
3. Controlla grafico andamento
4. Vedi top prodotti
5. Vedi vendite per città
6. Vedi top clienti
7. Analizza heatmap orari
```

**Vista Calendario**:
```bash
1. Apri /admin/calendario
2. Vedi calendario mese
3. Click su giorno con ordini
4. Vedi timeline consegne
5. Vedi riepilogo giorno
6. Torna al calendario
```

### Mobile Testing
```bash
1. Apri DevTools (F12)
2. Toggle device toolbar
3. Seleziona iPhone 12
4. Testa tutte le viste
5. Verifica sidebar hamburger
6. Controlla touch targets
```

---

## 💡 Tips per Matteo

### Scorciatoie
- **Oggi**: Filtro "Data: Oggi" sempre attivo di default
- **Da preparare**: Filtro "Stato: Da preparare" mostra pending + preparing
- **Pronti**: Filtro "Stato: Pronti" mostra solo ready

### Best Practices
1. **Mattina**: Esporta lista appena arrivano ordini
2. **Durante consegne**: Segna "Ritirato" subito
3. **Sera**: Controlla statistiche giornata
4. **Settimanale**: Pianifica su calendario

### Problemi Comuni

**Q: Non vedo ordini**  
A: Controlla filtri attivi (data, città, stato)

**Q: Ordine non cambia stato**  
A: Refresh pagina (dati mockati non persistono)

**Q: Export non funziona**  
A: Normale, è mockato. Fase 3 avrà PDF reale.

---

## 📞 Supporto

**Documentazione**:
- [README.md](./README.md) - Overview progetto
- [ADMIN_README.md](./ADMIN_README.md) - Questo file

**Codice**:
- `src/components/admin/` - Componenti admin
- `src/pages/admin/` - Pagine admin
- `src/data/adminMockData.js` - Dati mockati

---

## ✅ Checklist Fase 2

### Completato
- [x] Layout admin con sidebar
- [x] Vista Ordini completa
- [x] Vista Statistiche completa
- [x] Vista Calendario completa
- [x] KPI Cards componente
- [x] Status Badge componente
- [x] Order Card componente
- [x] Dati mockati realistici (80+ ordini)
- [x] Filtri funzionanti
- [x] Ricerca funzionante
- [x] Modal dettaglio ordine
- [x] Responsive mobile
- [x] Documentazione

### Da Fare (Fase 3)
- [ ] Backend Supabase
- [ ] Autenticazione
- [ ] API real-time
- [ ] Gestione Punti Ritrovo
- [ ] Gestione Prodotti
- [ ] Impostazioni
- [ ] Export PDF reale
- [ ] Notifiche push

---

**Dashboard Admin Fase 2**: ✅ **COMPLETATA**

🍗 **Pronto per testing con Matteo!** 💃
