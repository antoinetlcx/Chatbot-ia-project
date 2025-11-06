import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Building2, MessageCircle, AlertCircle, ShoppingBag, Plus } from 'lucide-react'
import { analyticsAPI } from '../../services/api'

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const data = await analyticsAPI.getDashboardStats()
      setStats(data.stats)
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Vue d'ensemble de vos logements et activités</p>
        </div>
        <Link
          to="/admin/properties"
          className="btn-primary inline-flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Nouveau Logement</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          title="Logements"
          value={stats?.totalProperties || 0}
          icon={<Building2 className="h-8 w-8" />}
          color="blue"
        />
        <StatsCard
          title="Conversations"
          value={stats?.totalConversations || 0}
          icon={<MessageCircle className="h-8 w-8" />}
          color="green"
        />
        <StatsCard
          title="Problèmes Ouverts"
          value={stats?.openIssues || 0}
          icon={<AlertCircle className="h-8 w-8" />}
          color="red"
        />
        <StatsCard
          title="Réservations"
          value={stats?.pendingBookings || 0}
          subtitle="en attente"
          icon={<ShoppingBag className="h-8 w-8" />}
          color="purple"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Actions Rapides</h2>
          <div className="space-y-3">
            <QuickActionButton to="/admin/properties">
              Voir tous mes logements
            </QuickActionButton>
            <QuickActionButton to="/admin/properties">
              Créer un nouveau logement
            </QuickActionButton>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Guide de Démarrage</h2>
          <ol className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm mr-3">
                1
              </span>
              <span>Créez votre premier logement</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm mr-3">
                2
              </span>
              <span>Ajoutez des informations à la base de connaissances</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm mr-3">
                3
              </span>
              <span>Personnalisez votre assistant IA Oulia</span>
            </li>
            <li className="flex items-start">
              <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm mr-3">
                4
              </span>
              <span>Téléchargez et affichez votre QR code</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  )
}

function StatsCard({ title, value, subtitle, icon, color }: any) {
  const colors: any = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500',
  }

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {subtitle && <p className="text-gray-500 text-sm mt-1">{subtitle}</p>}
        </div>
        <div className={`${colors[color]} text-white p-3 rounded-lg`}>{icon}</div>
      </div>
    </div>
  )
}

function QuickActionButton({ to, children }: any) {
  return (
    <Link
      to={to}
      className="block w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
    >
      {children}
    </Link>
  )
}
