import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, BookOpen, ShoppingBag, AlertCircle, BarChart3, Settings } from 'lucide-react'
import { propertiesAPI } from '../../services/api'

export default function PropertyDetailPage() {
  const { id } = useParams()
  const [property, setProperty] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProperty()
  }, [id])

  const loadProperty = async () => {
    try {
      const data = await propertiesAPI.getById(id!)
      setProperty(data.property)
    } catch (error) {
      console.error('Error loading property:', error)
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

  if (!property) {
    return <div>Logement non trouvé</div>
  }

  return (
    <div>
      <Link
        to="/admin/properties"
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Retour aux logements
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{property.name}</h1>
        <p className="text-gray-600 mt-2">{property.description}</p>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickLinkCard
          to={`/admin/properties/${id}/knowledge`}
          icon={<BookOpen className="h-8 w-8" />}
          title="Base de Connaissances"
          description="Gérer les fichiers et informations"
          color="blue"
        />
        <QuickLinkCard
          to={`/admin/properties/${id}/services`}
          icon={<ShoppingBag className="h-8 w-8" />}
          title="Services"
          description="Configurer les services réservables"
          color="green"
        />
        <QuickLinkCard
          to={`/admin/properties/${id}/issues`}
          icon={<AlertCircle className="h-8 w-8" />}
          title="Problèmes"
          description="Voir les signalements"
          color="red"
        />
        <QuickLinkCard
          to={`/admin/properties/${id}/analytics`}
          icon={<BarChart3 className="h-8 w-8" />}
          title="Analytics"
          description="Statistiques d'utilisation"
          color="purple"
        />
      </div>

      {/* Property Details */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Informations</h2>
          <dl className="space-y-3">
            <div>
              <dt className="text-sm font-medium text-gray-600">Type</dt>
              <dd className="text-gray-900">{property.type}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Adresse</dt>
              <dd className="text-gray-900">
                {property.address.street}, {property.address.city}, {property.address.country}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-gray-600">Statut</dt>
              <dd>
                <span
                  className={`inline-block px-2 py-1 text-xs rounded-full ${
                    property.isActive
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {property.isActive ? 'Actif' : 'Inactif'}
                </span>
              </dd>
            </div>
          </dl>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-900 mb-4">QR Code</h2>
          <div className="text-center">
            <img src={property.qrCode} alt="QR Code" className="mx-auto w-48 h-48" />
            <a
              href={property.qrCode}
              download={`${property.name}-qr.png`}
              className="btn-primary mt-4 inline-block"
            >
              Télécharger le QR Code
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function QuickLinkCard({ to, icon, title, description, color }: any) {
  const colors: any = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500',
  }

  return (
    <Link to={to} className="card hover:shadow-lg transition-shadow">
      <div className={`${colors[color]} text-white p-3 rounded-lg w-fit mb-4`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </Link>
  )
}
