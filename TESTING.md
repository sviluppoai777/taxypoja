# 🧪 Testing Guide - Taxi Pollo

## Test Manuali da Eseguire

### 1. Homepage

#### Desktop
- [ ] Hero section visibile e accattivante
- [ ] CTA "Prenota Ora" funziona
- [ ] Statistiche visualizzate correttamente
- [ ] Sezione "Come Funziona" chiara
- [ ] Prodotti in evidenza con immagini
- [ ] Zone coperte mostrate
- [ ] Recensioni leggibili
- [ ] Instagram feed carica
- [ ] Footer con tutti i link
- [ ] Scroll smooth tra sezioni

#### Mobile
- [ ] Menu hamburger funziona
- [ ] Hero responsive
- [ ] Prodotti in 1 colonna
- [ ] Statistiche in 2 colonne
- [ ] Footer leggibile
- [ ] Touch targets >44px

### 2. Menu Page

- [ ] Filtri categoria funzionano
- [ ] Prodotti si filtrano correttamente
- [ ] Pulsante "Aggiungi" funziona
- [ ] Badge "✓ Aggiunto" appare
- [ ] Carrello header si aggiorna
- [ ] Immagini caricano
- [ ] Info allergeni visibili
- [ ] Responsive su mobile

### 3. Booking Step 1 - Selezione

#### Funzionalità
- [ ] Dropdown città funziona
- [ ] Date disponibili evidenziate
- [ ] Date passate disabilitate
- [ ] Punti ritrovo appaiono dopo selezione
- [ ] Card punto selezionabile
- [ ] Badge "Ultimi posti" appare se <5 posti
- [ ] Pulsante "Apri Maps" funziona
- [ ] Pulsante "Continua" disabilitato se incompleto
- [ ] Progress bar a 25%

#### Edge Cases
- [ ] Nessuna città selezionata → niente date
- [ ] Nessuna data selezionata → niente punti
- [ ] Cambio città → reset data e punto
- [ ] Cambio data → reset punto

### 4. Booking Step 2 - Prodotti

#### Funzionalità
- [ ] Filtri categoria funzionano
- [ ] Pulsante "+" aggiunge al carrello
- [ ] Carrello sidebar appare
- [ ] Quantità si aggiorna
- [ ] Pulsante "-" riduce quantità
- [ ] Pulsante "🗑️" rimuove prodotto
- [ ] Totale calcolato correttamente
- [ ] Badge "Nel carrello" appare
- [ ] Pulsante "Procedi" disabilitato se carrello vuoto
- [ ] Progress bar a 50%

#### Calcoli
- [ ] 1x Pollo (€12) = €12
- [ ] 2x Pollo (€12) = €24
- [ ] Pollo + Tagliere (€12 + €28) = €40
- [ ] Rimozione aggiorna totale

#### Mobile
- [ ] Carrello in bottom sheet (opzionale)
- [ ] Prodotti in 1 colonna
- [ ] Controlli quantità accessibili

### 5. Booking Step 3 - Checkout

#### Validazione Form
- [ ] Nome vuoto → errore
- [ ] Telefono vuoto → errore
- [ ] Telefono invalido → errore
- [ ] Email vuota → errore
- [ ] Email invalida → errore
- [ ] Termini non accettati → errore
- [ ] Errori appaiono in real-time
- [ ] Errori scompaiono quando corretti

#### Sidebar Riepilogo
- [ ] Punto ritrovo corretto
- [ ] Data formattata correttamente
- [ ] Prodotti elencati
- [ ] Totale corretto
- [ ] Sidebar sticky su scroll

#### Submit
- [ ] Pulsante disabilitato se form invalido
- [ ] Loading state appare
- [ ] Redirect a Step 4 dopo 2s
- [ ] Progress bar a 75%

### 6. Booking Step 4 - Conferma

#### Visualizzazione
- [ ] Icona success animata
- [ ] Nome cliente mostrato
- [ ] Codice ordine univoco (formato TXP-YYYY-NNNN)
- [ ] Dettagli punto ritrovo
- [ ] Data formattata in italiano
- [ ] Lista prodotti corretta
- [ ] Totale corretto
- [ ] Progress bar a 100%

#### Azioni
- [ ] "Scarica PDF" → alert (mockato)
- [ ] "Apri Maps" → apre Google Maps
- [ ] "Aggiungi Calendario" → alert (mockato)
- [ ] "Condividi WhatsApp" → apre WhatsApp
- [ ] "Torna Home" → redirect homepage
- [ ] "Altro Ordine" → reset e redirect Step 1

#### Timeline
- [ ] Step 1: Email conferma
- [ ] Step 2: SMS reminder (se selezionato)
- [ ] Step 3: Ritiro e balletto

### 7. Navigazione

#### Header
- [ ] Logo → homepage
- [ ] Menu items → sezioni corrette
- [ ] Carrello badge → numero corretto
- [ ] Click carrello → Step 2
- [ ] "Prenota Ora" → Step 1
- [ ] Mobile menu funziona

#### Footer
- [ ] Link social → aprono in nuova tab
- [ ] Link email → apre client email
- [ ] Link telefono → apre dialer
- [ ] Link interni funzionano

#### Flow Completo
- [ ] Home → Step 1 → Step 2 → Step 3 → Step 4
- [ ] Pulsante "Indietro" funziona in ogni step
- [ ] Redirect se step precedente non completato
- [ ] Dati persistono tra step

### 8. Responsive Design

#### Breakpoints da Testare
- [ ] 320px (iPhone SE)
- [ ] 375px (iPhone 12)
- [ ] 414px (iPhone 12 Pro Max)
- [ ] 768px (iPad)
- [ ] 1024px (iPad Pro)
- [ ] 1280px (Desktop)
- [ ] 1920px (Desktop large)

#### Elementi Critici
- [ ] Nessuno scroll orizzontale
- [ ] Testo leggibile
- [ ] Immagini non distorte
- [ ] Pulsanti accessibili
- [ ] Form utilizzabili
- [ ] Carrello visibile

### 9. Performance

#### Lighthouse Audit
```bash
# Apri Chrome DevTools
# Lighthouse tab
# Run audit
```

**Target Scores**:
- [ ] Performance: >90
- [ ] Accessibility: >90
- [ ] Best Practices: >90
- [ ] SEO: >90

#### Network
- [ ] Immagini caricano velocemente
- [ ] Nessun errore 404
- [ ] Nessun errore console

### 10. Browser Compatibility

- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Chrome Mobile
- [ ] Safari iOS

### 11. Accessibilità

#### Keyboard Navigation
- [ ] Tab attraverso tutti gli elementi
- [ ] Focus visibile
- [ ] Enter su pulsanti funziona
- [ ] Escape chiude modal

#### Screen Reader
- [ ] Alt text su immagini
- [ ] Labels su input
- [ ] Errori annunciati
- [ ] Heading hierarchy corretta

#### Contrasto
- [ ] Testo su sfondo chiaro leggibile
- [ ] Testo su sfondo scuro leggibile
- [ ] Link distinguibili

---

## Test Scenari Utente

### Scenario 1: Maria (Cliente Abituale)
**Goal**: Ordinare 2 polli per cena famiglia

1. Apre homepage
2. Click "Prenota Ora"
3. Seleziona "Cerignola"
4. Seleziona domani
5. Seleziona "Piazza della Repubblica"
6. Click "Continua"
7. Aggiunge 2x Pollo Arrosto
8. Aggiunge 1x Patate al Forno
9. Click "Procedi Checkout"
10. Compila form
11. Accetta termini
12. Click "Conferma"
13. Vede conferma

**Tempo atteso**: <3 minuti
**Risultato**: ✅ Ordine confermato

### Scenario 2: Giuseppe (Nuovo Cliente)
**Goal**: Esplorare menu e ordinare tagliere

1. Apre homepage
2. Scroll per vedere prodotti
3. Click "Vedi Menu"
4. Filtra "Polli e Taglieri"
5. Aggiunge "Tagliere Completo"
6. Click badge carrello
7. Verifica carrello
8. Click "Procedi"
9. Seleziona città/data/punto
10. Compila form
11. Conferma ordine

**Tempo atteso**: <5 minuti
**Risultato**: ✅ Ordine confermato

### Scenario 3: Anna (Mobile User)
**Goal**: Ordinare da smartphone

1. Apre su mobile
2. Menu hamburger
3. "Prenota Ora"
4. Completa flow su mobile
5. Form compilabile
6. Conferma ricevuta

**Tempo atteso**: <4 minuti
**Risultato**: ✅ UX mobile fluida

---

## Bug Tracking

### Template Bug Report

```markdown
**Titolo**: [Breve descrizione]

**Severità**: Critico / Alto / Medio / Basso

**Pagina**: Homepage / Step 1 / Step 2 / Step 3 / Step 4

**Descrizione**:
[Cosa succede]

**Steps to Reproduce**:
1. 
2. 
3. 

**Comportamento Atteso**:
[Cosa dovrebbe succedere]

**Comportamento Attuale**:
[Cosa succede invece]

**Screenshot**:
[Se applicabile]

**Browser/Device**:
Chrome 120 / iPhone 14 iOS 17

**Console Errors**:
[Se presenti]
```

---

## Checklist Pre-Launch

### Funzionalità
- [ ] Tutti i test manuali passati
- [ ] Nessun bug critico
- [ ] Flow completo funzionante
- [ ] Dati mockati realistici

### Design
- [ ] Colori brand corretti
- [ ] Typography consistente
- [ ] Spacing uniforme
- [ ] Immagini ottimizzate

### Performance
- [ ] Lighthouse >90
- [ ] Nessun console error
- [ ] Caricamento <3s

### Contenuti
- [ ] Testi corretti
- [ ] Link funzionanti
- [ ] Contatti aggiornati
- [ ] Social link corretti

### SEO
- [ ] Meta tags
- [ ] Favicon
- [ ] robots.txt
- [ ] sitemap.xml

---

## Comandi Utili

```bash
# Dev server
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Check bundle size
npm run build -- --mode production

# Lighthouse CI (se configurato)
npm run lighthouse
```

---

**Happy Testing! 🧪🍗**
