# 🎯 START HERE - Taxi Pollo

## 👋 Benvenuto!

Hai appena ricevuto il **prototipo frontend completo** per il sistema di prenotazioni online di Taxi Pollo.

**Questo documento ti guida nei primi passi.**

---

## ⚡ Quick Start (5 minuti)

### 1️⃣ Apri il Terminale

**Windows**: 
- Premi `Win + R`
- Digita `cmd` o `powershell`
- Premi Enter

**Mac/Linux**:
- Apri Terminal

### 2️⃣ Naviga nella Cartella

```bash
cd C:\Users\amore\Desktop\taxypollo
```

### 3️⃣ Installa Dipendenze

```bash
npm install
```

⏱️ Tempo: ~2 minuti

### 4️⃣ Avvia il Progetto

```bash
npm run dev
```

### 5️⃣ Apri il Browser

Vai su: **http://localhost:5173**

🎉 **Il sito è live!**

---

## 📚 Cosa Leggere Dopo

### Per Tutti
1. **[QUICKSTART.md](./QUICKSTART.md)** - Tour guidato 3 minuti
2. **[README.md](./README.md)** - Overview completo progetto

### Per Sviluppatori
3. **[TESTING.md](./TESTING.md)** - Guida test completa
4. **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Come mettere online

### Per Project Manager
5. **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Riepilogo deliverable
6. **[NEXT_STEPS.md](./NEXT_STEPS.md)** - Prossime fasi

### Per Designer
7. **[tailwind.config.js](./tailwind.config.js)** - Design system
8. **[src/components/](./src/components/)** - Componenti UI

---

## 🗂️ Struttura File

```
taxypollo/
│
├── 📄 START_HERE.md          ← SEI QUI
├── 📄 QUICKSTART.md           ← Leggi dopo
├── 📄 README.md               ← Overview
├── 📄 TESTING.md              ← Test guide
├── 📄 DEPLOYMENT.md           ← Deploy guide
├── 📄 PROJECT_SUMMARY.md      ← Riepilogo
├── 📄 NEXT_STEPS.md           ← Prossime fasi
├── 📄 CHANGELOG.md            ← Versioning
│
├── 📁 src/                    ← Codice sorgente
│   ├── 📁 components/         ← Componenti UI
│   ├── 📁 pages/              ← Pagine (Home, Step 1-4)
│   ├── 📁 store/              ← State management
│   ├── 📁 data/               ← Dati mockati
│   └── 📁 utils/              ← Helper functions
│
├── 📁 public/                 ← Assets statici
├── 📄 package.json            ← Dipendenze
├── 📄 vite.config.js          ← Config Vite
└── 📄 tailwind.config.js      ← Config Tailwind
```

---

## 🎯 Cosa Puoi Fare Ora

### Opzione 1: Esplora il Prototipo (10 min)
```bash
npm run dev
```
Poi segui [QUICKSTART.md](./QUICKSTART.md)

### Opzione 2: Metti Online (15 min)
```bash
npm install -g vercel
vercel
```
Poi segui [DEPLOYMENT.md](./DEPLOYMENT.md)

### Opzione 3: Modifica Contenuti (30 min)
Apri `src/data/mockData.js` e personalizza:
- Prodotti
- Città
- Punti ritrovo
- Recensioni

### Opzione 4: Testa Tutto (60 min)
Segui [TESTING.md](./TESTING.md) per test completi

---

## 🆘 Problemi Comuni

### ❌ "npm: command not found"

**Soluzione**: Installa Node.js
1. Vai su [nodejs.org](https://nodejs.org)
2. Scarica versione LTS (18.x o superiore)
3. Installa
4. Riavvia terminale
5. Riprova `npm install`

### ❌ "Port 5173 already in use"

**Soluzione**: Vite userà automaticamente porta 5174

Oppure:
```bash
npm run dev -- --port 3000
```

### ❌ "Module not found"

**Soluzione**: 
```bash
rm -rf node_modules
npm install
```

### ❌ Immagini non caricano

**Normale**: Sono placeholder da Unsplash. In produzione userai foto reali.

---

## 📞 Contatti

**Domande sul Progetto?**
- Consulta documentazione in questa cartella
- Controlla [README.md](./README.md)

**Problemi Tecnici?**
- Verifica versione Node.js: `node --version` (deve essere ≥18)
- Controlla console browser (F12) per errori

**Vuoi Modifiche?**
- Leggi [NEXT_STEPS.md](./NEXT_STEPS.md)
- Contatta il team di sviluppo

---

## ✅ Checklist Primo Avvio

Completa questi step:

- [ ] Ho installato Node.js (≥18)
- [ ] Ho eseguito `npm install`
- [ ] Ho eseguito `npm run dev`
- [ ] Il sito si apre su http://localhost:5173
- [ ] Ho completato il tour in [QUICKSTART.md](./QUICKSTART.md)
- [ ] Ho letto [README.md](./README.md)
- [ ] Ho testato il booking flow completo
- [ ] Ho verificato responsive su mobile

---

## 🎓 Cosa Imparerai

Esplorando questo progetto scoprirai:

- ✅ React 18 (hooks, components, routing)
- ✅ Tailwind CSS (utility-first styling)
- ✅ Zustand (state management)
- ✅ Form validation
- ✅ Responsive design
- ✅ Component architecture
- ✅ Modern build tools (Vite)

---

## 🚀 Pronto per Iniziare?

### Step 1: Apri Terminale
### Step 2: `cd taxypollo`
### Step 3: `npm install`
### Step 4: `npm run dev`
### Step 5: Apri http://localhost:5173

---

## 📖 Documentazione Completa

| File | Contenuto | Tempo Lettura |
|------|-----------|---------------|
| [QUICKSTART.md](./QUICKSTART.md) | Tour guidato | 5 min |
| [README.md](./README.md) | Overview completo | 10 min |
| [TESTING.md](./TESTING.md) | Test manuali | 15 min |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Guida deploy | 10 min |
| [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) | Riepilogo | 5 min |
| [NEXT_STEPS.md](./NEXT_STEPS.md) | Roadmap | 10 min |
| [CHANGELOG.md](./CHANGELOG.md) | Versioning | 3 min |

**Totale**: ~1 ora per leggere tutto

---

## 🎉 Congratulazioni!

Hai tutto il necessario per:
- ✅ Esplorare il prototipo
- ✅ Testare il flusso utente
- ✅ Raccogliere feedback
- ✅ Mettere online
- ✅ Pianificare Fase 2

---

**Prossimo Step**: Leggi [QUICKSTART.md](./QUICKSTART.md) per tour guidato!

🍗 **Buon lavoro con Taxi Pollo!** 💃

---

*Hai domande? Tutti i file .md in questa cartella contengono informazioni dettagliate.*
