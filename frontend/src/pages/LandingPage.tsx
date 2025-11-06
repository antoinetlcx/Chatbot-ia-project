import { Link } from 'react-router-dom'
import { Home, MessageCircle, QrCode, Shield, Globe, Zap } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Home className="h-8 w-8 text-primary-600" />
            <span className="text-2xl font-bold text-gray-800">Oulia</span>
          </div>
          <div className="flex space-x-4">
            <Link to="/login" className="px-4 py-2 text-gray-700 hover:text-primary-600">
              Connexion
            </Link>
            <Link
              to="/register"
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Essayer Gratuitement
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          L'Assistant IA Intelligent pour vos
          <span className="text-primary-600"> Hébergements</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Remplacez votre livret d'accueil traditionnel par Oulia, un assistant IA multimodal
          accessible via QR code. Révolutionnez l'expérience de vos voyageurs.
        </p>
        <Link
          to="/register"
          className="inline-block px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all shadow-lg"
        >
          Créer mon Assistant IA
        </Link>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Pourquoi choisir Oulia ?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<MessageCircle className="h-10 w-10" />}
            title="Chatbot Multimodal"
            description="Texte, voix, images - Oulia comprend tout et répond en temps réel."
          />
          <FeatureCard
            icon={<QrCode className="h-10 w-10" />}
            title="Accès QR Code"
            description="Un simple scan et vos voyageurs accèdent à toutes les informations."
          />
          <FeatureCard
            icon={<Globe className="h-10 w-10" />}
            title="Traduction Automatique"
            description="Support multilingue instantané pour accueillir tous vos voyageurs."
          />
          <FeatureCard
            icon={<Shield className="h-10 w-10" />}
            title="Gestion des Problèmes"
            description="Les voyageurs signalent les problèmes directement, vous êtes notifié en temps réel."
          />
          <FeatureCard
            icon={<Zap className="h-10 w-10" />}
            title="Services Réservables"
            description="Petit-déjeuner, spa, activités - tout est réservable via le chatbot."
          />
          <FeatureCard
            icon={<Home className="h-10 w-10" />}
            title="Check-in Intelligent"
            description="Guidez vos voyageurs vocalement et visuellement jusqu'à la porte."
          />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary-600 py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à révolutionner votre hébergement ?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Rejoignez des centaines d'hôtes qui ont déjà adopté Oulia
          </p>
          <Link
            to="/register"
            className="inline-block px-8 py-4 bg-white text-primary-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transition-all shadow-lg"
          >
            Commencer Maintenant
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-6 text-center">
          <p>&copy; 2025 Oulia. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: any) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-primary-600 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}
