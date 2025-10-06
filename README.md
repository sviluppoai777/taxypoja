# 🍗 Taxi Pollo - Sistema Prenotazioni Online

![Taxi Pollo](https://img.shields.io/badge/Status-Fase%201%20Completata-success)
![React](https://img.shields.io/badge/React-18.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.1-purple)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-cyan)

**Prototipo frontend navigabile** del sistema di prenotazioni online per **Taxi Pollo - Il Re dei Polli**, il fenomeno virale della consegna pollo arrosto in Puglia.

> 🎯 **Obiettivo Fase 1**: Validare UX/UI del flusso di prenotazione completo con dati mockati, prima dello sviluppo backend.

---

## 📋 Indice

- [Quick Start](#-quick-start)
- [Features](#-features)
- [Struttura Progetto](#-struttura-progetto)
- [Tech Stack](#-tech-stack)
- [Design System](#-design-system)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)

---

## 🚀 Quick Start

### Prerequisiti

- Node.js 18.x o superiore
- npm o yarn

### Installazione

```bash
# 1. Clona il repository (se da Git)
git clone https://github.com/tuouser/taxi-pollo.git
cd taxi-pollo

# 2. Installa dipendenze
npm install

# 3. Avvia dev server
npm run dev

# 4. Apri browser
# http://localhost:5173
```

### Build Produzione

```bash
# Build
npm run build

# Preview build locale
npm run preview
```

---

## ✨ Features

### 🏠 Homepage
- Hero section accattivante con CTA
- Statistiche aziendali (16k+ follower, 50k+ polli)
- Sezione "Come Funziona" (3 step)
- Prodotti in evidenza
- Mappa zone coperte (5 città pugliesi)
- Social proof (recensioni 4.4/5)
- Instagram feed
- Storia aziendale (dal 1979)

### 🛒 Booking Flow (4 Step)

#### Step 1: Selezione Punto Ritrovo
- Dropdown città (Cerignola, Andria, Barletta, Foggia, Manfredonia)
- Calendario date disponibili
- Cards punti ritrovo con:
  - Indirizzo e orario
  - Posti disponibili
  - Link Google Maps
  - Badge "Ultimi posti"

#### Step 2: Composizione Ordine
- 18 prodotti in 4 categorie
- Filtri categoria
- Carrello sidebar sticky
- Gestione quantità real-time
- Calcolo totale automatico

#### Step 3: Checkout
- Form dati cliente (validazione real-time)
- Checkbox termini obbligatorio
- Opzioni SMS reminder e newsletter
- Riepilogo ordine sidebar

#### Step 4: Conferma
- Animazione success
- Codice ordine univoco
- Dettagli completi
- Azioni: PDF, Maps, Calendar, WhatsApp
- Timeline "Cosa succede ora"

### 📱 Menu Page
- Griglia prodotti completa
- Filtri categoria sticky
- Aggiungi al carrello rapido
- Info allergeni e porzioni

### 🎨 Componenti Riutilizzabili
- Button (4 variants)
- Card (hover + selected states)
- Input / Textarea (con validazione)
- Checkbox / Select
- Badge (6 variants)
- Modal / Toast
- ProgressBar
- Skeleton loaders
- Header / Footer

---

## 🏗️ Struttura Progetto

```
taxi-pollo/
├── public/
│   ├── chicken.svg          # Favicon
│   └── robots.txt           # SEO
├── src/
│   ├── components/          # Componenti riutilizzabili
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── ...
│   ├── pages/               # Pagine
│   │   ├── HomePage.jsx
│   │   ├── MenuPage.jsx
│   │   ├── BookingStep1.jsx
│   │   ├── BookingStep2.jsx
│   │   ├── BookingStep3.jsx
│   │   └── BookingStep4.jsx
│   ├── store/               # State management
│   │   └── bookingStore.js  # Zustand store
│   ├── data/                # Dati mockati
│   │   └── mockData.js
│   ├── utils/               # Helper functions
│   │   └── dateUtils.js
│   ├── App.jsx              # Router
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind + custom CSS
├── CHANGELOG.md             # Versioning
├── DEPLOYMENT.md            # Guida deploy
├── TESTING.md               # Guida test
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 📦 Tech Stack

### Core
- **React 18.3** - UI library
- **Vite 5.1** - Build tool
- **React Router DOM 6.22** - Routing

### Styling
- **Tailwind CSS 3.4** - Utility-first CSS
- **Google Fonts** - Poppins + Inter

### State Management
- **Zustand 4.5** - Lightweight state management

### UI/UX
- **Lucide React 0.344** - Icon library
- **date-fns 3.3** - Date formatting (locale IT)

---

## 🎨 Design System

### Colori Brand

```css
/* Primary (Giallo/Arancio) */
--primary-50:  #FFFBEB
--primary-500: #F59E0B  /* Main */
--primary-600: #D97706  /* Hover */

/* Secondary (Rosso) */
--secondary-500: #EF4444
--secondary-600: #DC2626

/* Neutrals */
--gray-50:  #F9FAFB   /* Backgrounds */
--gray-900: #111827   /* Text */
```

### Typography

- **Headings**: Poppins (600, 700)
- **Body**: Inter (400, 500, 600)

### Spacing

Base: **4px** (scale: 1, 2, 3, 4, 6, 8, 12, 16, 20)

### Breakpoints

- Mobile: `320px - 640px`
- Tablet: `641px - 1024px`
- Desktop: `1025px+`

---

## 🧪 Testing

Vedi [TESTING.md](./TESTING.md) per guida completa.

### Test Rapidi

```bash
# 1. Homepage
- Apri http://localhost:5173
- Verifica tutte le sezioni
- Test responsive (DevTools)

# 2. Booking Flow
- Click "Prenota Ora"
- Completa tutti i 4 step
- Verifica validazioni
- Controlla calcoli carrello

# 3. Performance
- Chrome DevTools → Lighthouse
- Target: >90 su tutti i punteggi
```

### Checklist Pre-Launch

- [ ] Tutti i link funzionano
- [ ] Form validation corretta
- [ ] Responsive mobile/tablet/desktop
- [ ] Nessun console error
- [ ] Lighthouse score >90
- [ ] Immagini ottimizzate

---

## 🚀 Deployment

Vedi [DEPLOYMENT.md](./DEPLOYMENT.md) per guida completa.

### Deploy Rapido su Vercel

```bash
# 1. Installa Vercel CLI
npm install -g vercel

# 2. Deploy
vercel

# 3. Deploy produzione
vercel --prod
```

### Deploy su Netlify

```bash
# 1. Build
npm run build

# 2. Deploy
npx netlify-cli deploy --prod --dir=dist
```

---

## 🗺️ Roadmap

### ✅ Fase 1: Frontend Prototipo (COMPLETATA)
- Homepage completa
- Booking flow 4 step
- Menu page
- Dati mockati
- Design system
- Responsive design

### 🔄 Fase 2: Backend & Admin (Prossima)
- [ ] Setup Supabase
- [ ] Database schema
- [ ] API endpoints
- [ ] Dashboard amministrativa
- [ ] Autenticazione

### 🔮 Fase 3: Integrazioni
- [ ] Email transazionali (Resend)
- [ ] SMS notifications (Twilio)
- [ ] Pagamenti online (Stripe)
- [ ] Google Maps API
- [ ] Analytics avanzati

### 🎯 Fase 4: Features Avanzate
- [ ] Sistema recensioni reale
- [ ] Programma fedeltà
- [ ] Notifiche push
- [ ] App mobile (React Native)
- [ ] Multi-lingua

---

## 📞 Contatti

**Taxi Pollo - Il Re dei Polli**

- 📍 Via Maria SS Ausiliatrice, 59/61 - 71042 Cerignola (FG)
- 📱 +39 346 893 7707
- 📧 matteopestilli6@gmail.com
- 📸 [@taxipollo_ilredeipolli](https://instagram.com/taxipollo_ilredeipolli)

---

## 📄 Licenza

© 2025 Taxi Pollo - Focacceria Pestilli. Tutti i diritti riservati.

---

## 🙏 Credits

- **Design & Development**: [Il tuo nome]
- **Cliente**: Matteo Pestilli - Taxi Pollo
- **Immagini**: Unsplash (placeholder)
- **Icons**: Lucide React

---

**Dal 1979 con Passione** 🍗💃

*Questo è un prototipo frontend. Per la versione live con backend, vedi Fase 2.*
