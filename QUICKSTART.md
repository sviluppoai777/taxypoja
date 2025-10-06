# ⚡ Quick Start Guide - Taxi Pollo

## 🎯 Obiettivo

Avviare il prototipo in **meno di 5 minuti** e testare il flusso completo.

---

## 📦 Installazione

```bash
# 1. Naviga nella cartella
cd taxypollo

# 2. Installa dipendenze (circa 2 minuti)
npm install

# 3. Avvia dev server
npm run dev
```

**Output atteso**:
```
  VITE v5.1.4  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

## 🧭 Tour Guidato (3 minuti)

### 1. Homepage (30 secondi)
**URL**: `http://localhost:5173/`

✅ Verifica:
- Hero section con "Il Pollo Arrosto a Legna..."
- Statistiche (16k+ clienti, 50k+ polli)
- Sezione "Come Funziona" (3 step)
- Prodotti in evidenza (4 cards)
- Zone coperte (5 città)
- Recensioni (6 cards)
- Instagram feed (8 immagini)

🎬 **Azione**: Scroll fino in fondo, poi click **"Prenota Ora"**

---

### 2. Step 1 - Selezione (45 secondi)
**URL**: `http://localhost:5173/prenota/step-1`

✅ Verifica:
- Progress bar: 25%
- Dropdown città funziona
- Calendario con date disponibili
- Cards punti ritrovo appaiono

🎬 **Azioni**:
1. Seleziona **"Cerignola"**
2. Click su una **data** (es. domani)
3. Click su **"Piazza della Repubblica"**
4. Click **"Continua"**

---

### 3. Step 2 - Prodotti (60 secondi)
**URL**: `http://localhost:5173/prenota/step-2`

✅ Verifica:
- Progress bar: 50%
- Griglia prodotti visibile
- Filtri categoria funzionano
- Carrello sidebar a destra

🎬 **Azioni**:
1. Click **"+ Aggiungi"** su "Pollo Arrosto Classico"
2. Verifica carrello si aggiorna (badge header + sidebar)
3. Click **"+"** per aumentare quantità a 2
4. Click **"+ Aggiungi"** su "Patate al Forno"
5. Verifica totale: €29.00 (2×€12 + 1×€5)
6. Click **"Procedi al Checkout"**

---

### 4. Step 3 - Checkout (45 secondi)
**URL**: `http://localhost:5173/prenota/step-3`

✅ Verifica:
- Progress bar: 75%
- Form dati cliente
- Riepilogo ordine sidebar
- Validazione real-time

🎬 **Azioni**:
1. Compila form:
   - Nome: **Mario Rossi**
   - Telefono: **333 123 4567**
   - Email: **mario@email.com**
2. Spunta **"Accetto i termini"**
3. (Opzionale) Spunta SMS reminder
4. Click **"Conferma Prenotazione"**
5. Attendi 2 secondi (loading)

---

### 5. Step 4 - Conferma (30 secondi)
**URL**: `http://localhost:5173/prenota/step-4`

✅ Verifica:
- Progress bar: 100%
- Icona success animata ✅
- Codice ordine (es. TXP-2025-1234)
- Dettagli completi:
  - Punto ritrovo
  - Data e ora
  - Prodotti ordinati
  - Totale €29.00
- Pulsanti azione (PDF, Maps, Calendar, WhatsApp)
- Timeline "Cosa succede ora"

🎬 **Azioni**:
1. Click **"Apri in Google Maps"** → si apre Maps
2. Click **"Condividi su WhatsApp"** → si apre WhatsApp
3. Click **"Torna alla Home"** → redirect homepage

---

## 🎨 Test Responsive (2 minuti)

### Desktop
**Risoluzione**: 1280px+

✅ Layout a 3-4 colonne
✅ Sidebar carrello visibile
✅ Menu completo in header

### Tablet
**Risoluzione**: 768px

1. Apri DevTools (F12)
2. Click icona device toolbar
3. Seleziona "iPad"
4. Refresh pagina

✅ Layout a 2 colonne
✅ Sidebar carrello sticky
✅ Menu completo

### Mobile
**Risoluzione**: 375px (iPhone)

1. DevTools → device toolbar
2. Seleziona "iPhone 12"
3. Refresh pagina

✅ Layout a 1 colonna
✅ Menu hamburger
✅ Carrello accessibile
✅ Form compilabile
✅ Touch targets >44px

---

## 🧪 Test Funzionalità (3 minuti)

### Test Carrello
```
1. Vai a /menu
2. Aggiungi "Pollo Arrosto" → carrello = 1 item
3. Aggiungi "Tagliere Completo" → carrello = 2 items
4. Click badge carrello header → vai a Step 2
5. Aumenta quantità pollo a 3 → totale aggiornato
6. Rimuovi tagliere → totale ricalcolato
✅ Carrello funziona correttamente
```

### Test Validazione Form
```
1. Vai a /prenota/step-3
2. Click "Conferma" senza compilare → errori appaiono
3. Inserisci nome → errore nome scompare
4. Inserisci email invalida (es. "test") → errore email
5. Inserisci email valida → errore scompare
6. Non spuntare termini → errore termini
7. Spunta termini → errore scompare
✅ Validazione funziona
```

### Test Navigation
```
1. Homepage → click "Prenota Ora" → Step 1
2. Step 1 → click "Indietro" → Homepage
3. Step 1 → completa → Step 2
4. Step 2 → click "Indietro" → Step 1
5. Step 2 → aggiungi prodotti → Step 3
6. Step 3 → click "Indietro" → Step 2 (dati persistono)
7. Step 3 → conferma → Step 4
8. Step 4 → "Torna Home" → Homepage
✅ Navigation funziona
```

---

## 🐛 Troubleshooting

### Problema: `npm install` fallisce

**Soluzione**:
```bash
# Pulisci cache npm
npm cache clean --force

# Riprova
npm install
```

### Problema: Porta 5173 occupata

**Soluzione**:
```bash
# Vite userà automaticamente porta successiva (5174)
# Oppure specifica porta manualmente:
npm run dev -- --port 3000
```

### Problema: Immagini non caricano

**Causa**: Unsplash rate limit

**Soluzione**: Le immagini sono placeholder da Unsplash. Se non caricano, è normale. In produzione userai immagini locali.

### Problema: Date non selezionabili

**Causa**: Le date mockate sono relative a oggi

**Soluzione**: Normale, il calendario mostra solo date future disponibili (generate dinamicamente).

---

## ✅ Checklist Completamento

Hai completato il Quick Start se:

- [ ] Homepage carica correttamente
- [ ] Hai completato il booking flow (Step 1→2→3→4)
- [ ] Carrello funziona (aggiungi/rimuovi/quantità)
- [ ] Form validazione funziona
- [ ] Responsive su mobile/tablet/desktop
- [ ] Nessun errore in console (F12)

---

## 🚀 Prossimi Step

### Per Sviluppatori
1. Leggi [README.md](./README.md) per overview completa
2. Esplora [TESTING.md](./TESTING.md) per test approfonditi
3. Vedi [DEPLOYMENT.md](./DEPLOYMENT.md) per deploy

### Per Designer
1. Verifica design system in `tailwind.config.js`
2. Controlla componenti in `src/components/`
3. Testa UX su dispositivi reali

### Per Product Owner
1. Testa user flow completo
2. Verifica copy e contenuti
3. Valida dati mockati in `src/data/mockData.js`

---

## 📞 Supporto

**Problemi?**
- Controlla console browser (F12)
- Verifica versione Node.js: `node --version` (deve essere ≥18)
- Riavvia dev server: `Ctrl+C` poi `npm run dev`

**Tutto funziona?** 🎉
Procedi con il testing completo o il deployment!

---

**Tempo totale**: ~5 minuti
**Difficoltà**: ⭐ Facile

🍗 Buon testing!
