# 🚀 Guida al Deployment - Taxi Pollo

## Deploy su Vercel (Raccomandato)

### Setup Rapido

1. **Installa Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Deploy in Produzione**
   ```bash
   vercel --prod
   ```

### Deploy via GitHub

1. Pusha il codice su GitHub
2. Vai su [vercel.com](https://vercel.com)
3. Clicca "New Project"
4. Importa il repository
5. Vercel rileverà automaticamente Vite
6. Clicca "Deploy"

**URL Esempio**: `https://taxi-pollo.vercel.app`

---

## Deploy su Netlify

### Via CLI

1. **Installa Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod --dir=dist
   ```

### Via GitHub

1. Pusha su GitHub
2. Vai su [netlify.com](https://netlify.com)
3. "New site from Git"
4. Seleziona repository
5. Build command: `npm run build`
6. Publish directory: `dist`
7. Deploy

---

## Configurazione Build

### Variabili d'Ambiente

Aggiungi nel pannello di controllo:

```
VITE_API_URL=https://api.taxipollo.com
```

### Build Settings

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 18.x o superiore

---

## Ottimizzazioni Pre-Deploy

### 1. Comprimi Immagini

Usa [TinyPNG](https://tinypng.com) o [Squoosh](https://squoosh.app) per ottimizzare le immagini.

### 2. Verifica Build Locale

```bash
npm run build
npm run preview
```

### 3. Test Lighthouse

Apri Chrome DevTools → Lighthouse → Run audit

**Target Scores**:
- Performance: >90
- Accessibility: >90
- Best Practices: >90
- SEO: >90

---

## Domini Personalizzati

### Vercel

1. Vai su Project Settings → Domains
2. Aggiungi `www.taxipollo.com`
3. Configura DNS:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

### Netlify

1. Domain Settings → Add custom domain
2. Configura DNS:
   ```
   Type: CNAME
   Name: www
   Value: your-site.netlify.app
   ```

---

## Monitoraggio

### Analytics

Aggiungi Google Analytics in `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Error Tracking

Considera [Sentry](https://sentry.io) per tracking errori in produzione.

---

## Checklist Pre-Launch

- [ ] Build funziona senza errori
- [ ] Tutte le pagine sono accessibili
- [ ] Form validation funziona
- [ ] Responsive su mobile/tablet/desktop
- [ ] Immagini ottimizzate
- [ ] Meta tags SEO configurati
- [ ] Favicon presente
- [ ] Analytics configurato
- [ ] Domini configurati
- [ ] SSL attivo (HTTPS)
- [ ] Test su browser multipli
- [ ] Performance >90 su Lighthouse

---

## Supporto

Per problemi di deployment:
- Vercel: [vercel.com/support](https://vercel.com/support)
- Netlify: [netlify.com/support](https://netlify.com/support)

**Buon lancio! 🚀🍗**
