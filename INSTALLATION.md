# 📦 Guide d'Installation - Oulia

## 🚀 Installation Rapide

### Prérequis

Assurez-vous d'avoir installé :
- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **MongoDB** (local ou cloud)
- **Clé API Google Gemini** (gratuite sur [Google AI Studio](https://makersuite.google.com/app/apikey))

### Étape 1 : Cloner le projet

```bash
git clone <votre-repo-url>
cd Chatbot-ia-project
```

### Étape 2 : Installer les dépendances

```bash
# Installer toutes les dépendances (backend + frontend)
npm install
```

### Étape 3 : Configuration Backend

1. Copiez le fichier d'environnement exemple :
```bash
cd backend
cp .env.example .env
```

2. Éditez `backend/.env` avec vos informations :

```env
# Port du serveur
PORT=5000
NODE_ENV=development

# MongoDB
DATABASE_URL=mongodb://localhost:27017/oulia-db
# OU pour MongoDB Atlas:
# DATABASE_URL=mongodb+srv://username:password@cluster.mongodb.net/oulia-db

# JWT Secret (générez une clé aléatoire forte)
JWT_SECRET=votre-secret-jwt-tres-securise-changez-moi
JWT_EXPIRES_IN=7d

# Google Gemini API
GEMINI_API_KEY=votre-cle-api-gemini-ici

# Cloudinary (optionnel pour stockage cloud)
CLOUDINARY_CLOUD_NAME=votre-cloud-name
CLOUDINARY_API_KEY=votre-api-key
CLOUDINARY_API_SECRET=votre-api-secret

# URLs
FRONTEND_URL=http://localhost:5173
APP_URL=http://localhost:5173
```

### Étape 4 : Configuration Frontend

1. Copiez le fichier d'environnement exemple :
```bash
cd ../frontend
cp .env.example .env
```

2. Éditez `frontend/.env` :

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_URL=http://localhost:5173
```

### Étape 5 : Démarrer l'application

#### Option 1 : Lancer tout en même temps (recommandé)

```bash
# Depuis la racine du projet
npm run dev
```

Cela lance automatiquement :
- Backend sur http://localhost:5000
- Frontend sur http://localhost:5173

#### Option 2 : Lancer séparément

Terminal 1 (Backend) :
```bash
cd backend
npm run dev
```

Terminal 2 (Frontend) :
```bash
cd frontend
npm run dev
```

### Étape 6 : Accéder à l'application

Ouvrez votre navigateur et accédez à :
- **Frontend** : http://localhost:5173
- **API Backend** : http://localhost:5000/api/health

## 🔑 Obtenir votre clé API Gemini

1. Allez sur [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Connectez-vous avec votre compte Google
3. Cliquez sur "Create API Key"
4. Copiez la clé et collez-la dans `backend/.env`

**Note** : L'API Gemini offre un quota gratuit généreux pour le développement.

## 🗄️ Configuration MongoDB

### Option 1 : MongoDB Local

1. Installez MongoDB Community Edition : https://www.mongodb.com/try/download/community
2. Démarrez MongoDB :
   ```bash
   # macOS
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod

   # Windows
   # MongoDB démarre automatiquement après l'installation
   ```
3. Utilisez l'URL : `mongodb://localhost:27017/oulia-db`

### Option 2 : MongoDB Atlas (Cloud - Gratuit)

1. Créez un compte sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Créez un cluster gratuit (M0)
3. Configurez un utilisateur de base de données
4. Autorisez votre IP dans "Network Access"
5. Obtenez votre connection string
6. Utilisez l'URL : `mongodb+srv://username:password@cluster.mongodb.net/oulia-db`

## ✅ Vérification de l'installation

1. **Backend** : Visitez http://localhost:5000/api/health
   - Vous devriez voir : `{"status":"OK","message":"Oulia API is running"}`

2. **Frontend** : Visitez http://localhost:5173
   - Vous devriez voir la landing page d'Oulia

3. **Base de données** : Vérifiez la console du backend
   - Vous devriez voir : `✅ MongoDB connected successfully`

## 🐛 Dépannage

### Erreur de connexion MongoDB

```
❌ MongoDB connection failed
```

**Solutions** :
- Vérifiez que MongoDB est démarré
- Vérifiez votre `DATABASE_URL` dans `.env`
- Pour MongoDB Atlas, vérifiez que votre IP est autorisée

### Erreur Gemini API

```
Failed to generate response: API key not valid
```

**Solutions** :
- Vérifiez que `GEMINI_API_KEY` est correctement définie dans `backend/.env`
- Régénérez une nouvelle clé API sur Google AI Studio

### Port déjà utilisé

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solutions** :
- Changez le PORT dans `backend/.env`
- Ou arrêtez l'application qui utilise le port :
  ```bash
  # macOS/Linux
  lsof -ti:5000 | xargs kill -9

  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### Problème de CORS

**Solution** :
- Vérifiez que `FRONTEND_URL` dans `backend/.env` correspond à l'URL de votre frontend

## 📱 Premier test

1. **Créez un compte** : http://localhost:5173/register
2. **Créez un logement** via le dashboard admin
3. **Téléchargez le QR code** généré
4. **Scannez-le** avec votre téléphone (ou ouvrez l'URL)
5. **Testez le chatbot** Oulia !

## 🚀 Déploiement en production

Voir le fichier [DEPLOYMENT.md](./DEPLOYMENT.md) pour les instructions de déploiement.

## 💬 Support

- **Issues** : Ouvrez une issue sur GitHub
- **Documentation** : Consultez le [README.md](./README.md)

---

Bon développement avec Oulia ! 🏠✨
