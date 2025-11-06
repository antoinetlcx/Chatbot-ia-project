# 🚀 Guide de Déploiement - Oulia

Ce guide vous accompagne pour déployer Oulia en production.

## 📋 Options de déploiement recommandées

### Backend
- **Railway** (recommandé) - Simple et gratuit
- **Render** - Alternative gratuite
- **Heroku** - Option payante
- **DigitalOcean** - VPS complet

### Frontend
- **Vercel** (recommandé) - Gratuit et optimisé pour React
- **Netlify** - Alternative gratuite
- **CloudFlare Pages** - Rapide et gratuit

### Base de données
- **MongoDB Atlas** (recommandé) - Gratuit jusqu'à 512 MB

## 🔧 Déploiement Backend sur Railway

### 1. Prérequis
- Compte [Railway](https://railway.app)
- Repository Git avec votre code

### 2. Étapes

1. **Créez un nouveau projet sur Railway**
   - Connectez votre repository GitHub
   - Railway détectera automatiquement Node.js

2. **Configurez les variables d'environnement**

   Dans Railway Dashboard > Variables :
   ```env
   NODE_ENV=production
   PORT=5000
   DATABASE_URL=<votre-mongodb-atlas-url>
   JWT_SECRET=<votre-secret-securise>
   JWT_EXPIRES_IN=7d
   GEMINI_API_KEY=<votre-cle-gemini>
   CLOUDINARY_CLOUD_NAME=<optionnel>
   CLOUDINARY_API_KEY=<optionnel>
   CLOUDINARY_API_SECRET=<optionnel>
   FRONTEND_URL=<votre-url-frontend-vercel>
   APP_URL=<votre-url-frontend-vercel>
   ```

3. **Configurez le build**

   Railway détecte automatiquement `package.json`, mais vous pouvez personnaliser :
   - **Build Command** : `cd backend && npm install && npm run build`
   - **Start Command** : `cd backend && npm start`

4. **Déployez**
   - Railway déploie automatiquement à chaque push Git
   - Récupérez l'URL générée (ex: `https://oulia-backend.up.railway.app`)

## 🌐 Déploiement Frontend sur Vercel

### 1. Prérequis
- Compte [Vercel](https://vercel.com)
- Repository Git avec votre code

### 2. Étapes

1. **Importez votre projet**
   - Connectez votre repository GitHub
   - Sélectionnez le dossier `frontend`

2. **Configurez le build**

   Vercel détecte Vite automatiquement, mais vérifiez :
   - **Framework Preset** : Vite
   - **Root Directory** : `frontend`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`

3. **Configurez les variables d'environnement**

   Dans Vercel Dashboard > Settings > Environment Variables :
   ```env
   VITE_API_URL=https://oulia-backend.up.railway.app/api
   VITE_APP_URL=https://votre-app.vercel.app
   ```

4. **Déployez**
   - Vercel déploie automatiquement
   - Récupérez l'URL (ex: `https://oulia.vercel.app`)

5. **Mettez à jour le backend**

   Retournez sur Railway et mettez à jour :
   ```env
   FRONTEND_URL=https://oulia.vercel.app
   APP_URL=https://oulia.vercel.app
   ```

## 🗄️ Configuration MongoDB Atlas

### 1. Créez un cluster

1. Allez sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Créez un cluster gratuit (M0 Sandbox)
3. Choisissez votre région (la plus proche de votre serveur)

### 2. Configurez l'accès

1. **Database Access**
   - Créez un utilisateur avec mot de passe
   - Notez le nom d'utilisateur et mot de passe

2. **Network Access**
   - Ajoutez `0.0.0.0/0` (autoriser toutes les IPs)
   - ⚠️ En production, limitez aux IPs de Railway/Render

### 3. Obtenez la connection string

1. Cliquez sur "Connect"
2. Choisissez "Connect your application"
3. Copiez la connection string
4. Remplacez `<password>` par votre mot de passe
5. Remplacez `<dbname>` par `oulia-db`

Exemple :
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/oulia-db
```

## 🔐 Sécurité en Production

### Variables d'environnement sensibles

**NE JAMAIS** commiter :
- Clés API
- Secrets JWT
- Mots de passe
- Connection strings de base de données

### JWT Secret

Générez un secret fort :
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### CORS

Limitez les origines autorisées dans `backend/src/server.ts` :
```typescript
app.use(cors({
  origin: process.env.FRONTEND_URL, // Uniquement votre frontend
  credentials: true,
}))
```

## 📊 Monitoring et Logs

### Railway
- Dashboard > Logs pour voir les logs en temps réel
- Metrics pour surveiller l'utilisation

### Vercel
- Analytics intégré
- Real-time logs dans le dashboard

## 🔄 CI/CD Automatique

Les deux plateformes déploient automatiquement à chaque push sur `main` :

```bash
git add .
git commit -m "Update feature"
git push origin main
# ✅ Déploiement automatique !
```

## 🌍 Domaine personnalisé

### Vercel
1. Settings > Domains
2. Ajoutez votre domaine
3. Configurez les DNS selon les instructions

### Railway
1. Settings > Domains
2. Ajoutez votre domaine
3. Configurez les DNS

## 📱 Test du déploiement

1. **Backend** : `https://votre-backend.railway.app/api/health`
   - Devrait retourner `{"status":"OK"}`

2. **Frontend** : `https://votre-app.vercel.app`
   - Devrait afficher la landing page

3. **Flow complet** :
   - Créez un compte
   - Créez un logement
   - Testez le QR code sur mobile

## 💰 Coûts

### Gratuit (suffisant pour démarrer)
- **Frontend Vercel** : Gratuit (bande passante illimitée)
- **Backend Railway** : $5 de crédit gratuit/mois
- **MongoDB Atlas** : Gratuit jusqu'à 512 MB
- **Gemini API** : Quota gratuit généreux

### Scale-up (si nécessaire)
- **Railway** : ~$5-20/mois selon usage
- **MongoDB Atlas** : ~$9/mois pour 2GB
- **Cloudinary** : Gratuit jusqu'à 25 GB

## 🆘 Dépannage

### Erreur 500 du backend
- Vérifiez les logs Railway
- Vérifiez que `DATABASE_URL` est correcte
- Vérifiez que toutes les variables d'environnement sont définies

### CORS Error
- Vérifiez `FRONTEND_URL` dans Railway
- Vérifiez `VITE_API_URL` dans Vercel

### Base de données non accessible
- Vérifiez Network Access dans MongoDB Atlas
- Vérifiez que la connection string est correcte

## 📚 Ressources

- [Railway Docs](https://docs.railway.app)
- [Vercel Docs](https://vercel.com/docs)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com)

---

Bon déploiement ! 🚀
