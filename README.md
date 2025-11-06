# 🏠 Oulia - Assistant IA Intelligent pour Hébergements Touristiques

Application universelle et intelligente pour les hôtes Airbnb, hôtels, chambres d'hôtes et locations saisonnières.
Remplace le livret d'accueil traditionnel par un assistant IA multimodal accessible via QR code.

## 🌟 Fonctionnalités Principales

### 🧑‍💼 Espace Admin (Hôte)
- **Gestion Multi-Logements** : Gérez plusieurs propriétés depuis un seul compte
- **Base de Connaissances** : Uploadez documents, PDFs, images, vidéos
- **Prompt Builder** : Personnalisez la personnalité et le ton de votre IA
- **Services Réservables** : Configurez petit-déjeuner, spa, activités, etc.
- **Check-in Intelligent** : Créez des parcours d'arrivée interactifs
- **Analytics Dashboard** : Suivez les interactions et questions fréquentes
- **Alertes Automatiques** : Recevez les signalements de problèmes en temps réel
- **Génération QR Code** : Un QR code unique par logement

### 🏡 Espace Client (Voyageur)
- **Chatbot Oulia** : Assistant IA conversationnel propulsé par Gemini
- **Multimodal** : Texte, voix, et reconnaissance d'images
- **Traduction Instantanée** : Support multilingue automatique
- **Check-in Guidé** : Navigation vocale et visuelle
- **Conciergerie Intégrée** : Réservation de services et recommandations
- **Déclaration Problèmes** : Signalement avec photos et description
- **Accessible sans inscription** : Via QR code ou lien direct

## 🏗️ Architecture Technique

```
oulia-airbnb-assistant/
├── frontend/               # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/    # Composants réutilisables
│   │   ├── pages/         # Pages Admin & Client
│   │   ├── services/      # API calls & intégrations
│   │   ├── contexts/      # State management
│   │   └── utils/         # Helpers & utilities
│   └── public/            # Assets statiques
│
├── backend/               # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── routes/        # API endpoints
│   │   ├── controllers/   # Business logic
│   │   ├── models/        # Database models
│   │   ├── services/      # External services (Gemini, Storage)
│   │   ├── middleware/    # Auth, validation, error handling
│   │   └── utils/         # Helpers
│   └── uploads/           # Temporary file storage
│
└── shared/                # Types & constants partagés
```

## 🚀 Démarrage Rapide

### Prérequis
- Node.js >= 18.0.0
- npm >= 9.0.0
- MongoDB ou PostgreSQL
- Clé API Google Gemini

### Installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd Chatbot-ia-project
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration des variables d'environnement**

Backend (`backend/.env`):
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=your_database_url
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_URL=your_cloudinary_url
FRONTEND_URL=http://localhost:5173
```

Frontend (`frontend/.env`):
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_URL=http://localhost:5173
```

4. **Lancer l'application**
```bash
# Développement (frontend + backend)
npm run dev

# Ou séparément
npm run dev:frontend
npm run dev:backend
```

5. **Accéder à l'application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

## 📦 Stack Technologique

### Frontend
- **React 18** - UI Library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Query** - Data fetching
- **Socket.io Client** - Real-time updates

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **TypeScript** - Type safety
- **MongoDB/Mongoose** - Database
- **JWT** - Authentication
- **Multer** - File uploads
- **Socket.io** - WebSockets
- **Google Gemini API** - AI capabilities

### Intégrations
- **Google Gemini** - Chatbot multimodal
- **Web Speech API** - Reconnaissance vocale
- **Google Translate API** - Traduction
- **QRCode.js** - Génération QR codes
- **Cloudinary** - Stockage médias

## 🔐 Sécurité

- Authentification JWT
- Validation des données avec Zod
- Rate limiting
- CORS configuré
- Sanitization des inputs
- Encryption des données sensibles

## 📱 Déploiement

### Frontend (Vercel/Netlify)
```bash
npm run build --workspace=frontend
# Deploy dist/ folder
```

### Backend (Railway/Render/Heroku)
```bash
npm run build --workspace=backend
npm start
```

## 🤝 Contribution

1. Fork le projet
2. Créez votre branche (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrez une Pull Request

## 📄 Licence

MIT License - voir le fichier [LICENSE](LICENSE)

## 👥 Auteurs

Développé pour révolutionner l'expérience d'hébergement touristique avec l'intelligence artificielle.

## 📞 Support

Pour toute question ou support, contactez-nous à support@oulia.app