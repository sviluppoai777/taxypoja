# 🧪 Come Testare Taxi Pollo

## ⚡ Quick Start (2 minuti)

```bash
# 1. Apri terminale
cd c:/Users/amore/Desktop/taxypollo

# 2. Avvia progetto
npm run dev

# 3. Apri browser
# http://localhost:5173
```

---

## 🎯 Cosa Testare

### 1️⃣ Frontend Cliente (5 minuti)

**Homepage** → `http://localhost:5173/`
- [ ] Hero section carica
- [ ] Statistiche visibili
- [ ] Prodotti in evidenza mostrati
- [ ] Scroll smooth tra sezioni
- [ ] Footer completo

**Prenotazione Completa**:
```
1. Click "Prenota Ora"
2. Seleziona "Andria"
3. Seleziona una data (es. domani)
4. Click su "Piazza Repubblica"
5. Click "Continua"
6. Aggiungi 2x "Pollo Arrosto"
7. Aggiungi "Patate al Forno"
8. Click "Procedi Checkout"
9. Compila form:
   - Nome: Mario Rossi
   - Tel: 333 123 4567
   - Email: mario@test.com
10. Spunta "Accetto termini"
11. Click "Conferma"
12. ✅ Vedi conferma ordine
```

**Tempo atteso**: 3 minuti

---

### 2️⃣ Dashboard Admin (5 minuti)

**Vista Ordini** → `http://localhost:5173/admin/ordini`
- [ ] Vedi 4 KPI cards
- [ ] Vedi ordini raggruppati per punto
- [ ] Prova filtro "Città: Andria"
- [ ] Prova ricerca "Mario"
- [ ] Espandi punto ritrovo
- [ ] Cambia stato ordine
- [ ] Apri dettaglio ordine
- [ ] Click "Esporta Lista"

**Vista Statistiche** → `http://localhost:5173/admin/statistiche`
- [ ] Vedi KPI mensili
- [ ] Vedi grafico andamento
- [ ] Vedi top 5 prodotti
- [ ] Vedi vendite per città
- [ ] Vedi heatmap orari

**Vista Calendario** → `http://localhost:5173/admin/calendario`
- [ ] Vedi calendario mese
- [ ] Click su giorno con ordini
- [ ] Vedi timeline consegne
- [ ] Vedi riepilogo

---

### 3️⃣ Mobile Responsive (3 minuti)

**Chrome DevTools**:
```
1. Premi F12
2. Click icona device (Ctrl+Shift+M)
3. Seleziona "iPhone 12"
4. Refresh pagina
```

**Test**:
- [ ] Homepage responsive
- [ ] Menu hamburger funziona
- [ ] Booking flow completabile
- [ ] Admin sidebar collassa
- [ ] Touch targets >44px

---

## ✅ Checklist Rapida

### Frontend Cliente
- [ ] Homepage carica correttamente
- [ ] Booking flow completo funziona
- [ ] Carrello add/remove funziona
- [ ] Form validation funziona
- [ ] Conferma ordine appare

### Dashboard Admin
- [ ] Login admin accessibile
- [ ] Vista ordini mostra dati
- [ ] Filtri funzionano
- [ ] Statistiche visualizzate
- [ ] Calendario interattivo

### Responsive
- [ ] Mobile (375px) OK
- [ ] Tablet (768px) OK
- [ ] Desktop (1280px) OK

### Performance
- [ ] Caricamento <3s
- [ ] Nessun console error
- [ ] Animazioni smooth

---

## 🐛 Problemi Comuni

### "npm: command not found"
**Soluzione**: Installa Node.js da [nodejs.org](https://nodejs.org)

### "Port 5173 already in use"
**Soluzione**: Vite userà porta 5174 automaticamente

### "Immagini non caricano"
**Normale**: Sono placeholder da Unsplash. Possibile rate limit.

### "Dati non persistono"
**Normale**: Sono mockati. Refresh = reset dati.

---

## 📊 Test Scenari Reali

### Scenario 1: Cliente Nuovo
```
Goal: Ordinare pollo per cena

1. Apri homepage
2. Leggi "Come Funziona"
3. Click "Prenota Ora"
4. Seleziona città/data/punto
5. Aggiungi prodotti
6. Completa checkout
7. Ricevi conferma

Tempo: <5 minuti
```

### Scenario 2: Matteo Mattina
```
Goal: Preparare lista cucina

1. Apri /admin/ordini
2. Vedi ordini oggi
3. Espandi punti ritrovo
4. Click "Esporta Lista"
5. Stampa (mockato)

Tempo: <2 minuti
```

### Scenario 3: Matteo Durante Consegne
```
Goal: Segnare ordini ritirati

1. Apri /admin/ordini su mobile
2. Filtra punto corrente
3. Segna ordini "Ritirato"
4. Chiama cliente se serve

Tempo: <1 minuto per ordine
```

---

## 🎯 Feedback da Raccogliere

### Da Clienti (5-10 persone)
- [ ] Il flusso è chiaro? (1-5)
- [ ] Quanto tempo hai impiegato? (minuti)
- [ ] Cosa ti è piaciuto?
- [ ] Cosa miglioreresti?
- [ ] Useresti questo vs WhatsApp? (Sì/No)

### Da Matteo
- [ ] Dashboard utile? (1-5)
- [ ] Riesci a trovare ordini velocemente?
- [ ] Export lista funzionale?
- [ ] Statistiche comprensibili?
- [ ] Cosa manca?
- [ ] Ore risparmiate stimate?

---

## 📝 Template Feedback

```markdown
## Test Taxi Pollo - Feedback

**Nome**: _______________
**Ruolo**: Cliente / Admin
**Device**: Mobile / Desktop
**Data**: _______________

### Esperienza Generale (1-5)
- Facilità d'uso: ☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5
- Design: ☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5
- Velocità: ☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5

### Cosa Funziona Bene
- 
- 
- 

### Cosa Migliorare
- 
- 
- 

### Bug Trovati
- 
- 

### Suggerimenti
- 
- 

### Useresti questo sistema?
☐ Sì, assolutamente
☐ Sì, con modifiche
☐ Forse
☐ No

### Note Aggiuntive
___________________________________
___________________________________
```

---

## 🚀 Dopo il Testing

### Se Feedback Positivo (>80%)
1. Deploy su Vercel
2. Condividi URL pubblico
3. Testa con più utenti
4. Pianifica Fase 3 (Backend)

### Se Feedback Negativo
1. Analizza problemi comuni
2. Prioritizza modifiche
3. Implementa fix
4. Ri-testa

---

## 📞 Supporto

**Problemi Tecnici**:
- Controlla console (F12)
- Verifica Node.js: `node --version`
- Riavvia server: Ctrl+C → `npm run dev`

**Domande sul Progetto**:
- Leggi [README.md](./README.md)
- Leggi [ADMIN_README.md](./ADMIN_README.md)
- Leggi [PROGETTO_COMPLETO.md](./PROGETTO_COMPLETO.md)

---

## ✅ Completato Testing?

**Prossimi Step**:
1. Raccogli feedback (Google Forms)
2. Analizza risultati
3. Decidi modifiche
4. Pianifica Fase 3

---

🍗 **Buon Testing!** 💃

*Tempo totale test completo: ~15 minuti*
