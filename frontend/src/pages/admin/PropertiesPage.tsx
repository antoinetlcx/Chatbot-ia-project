import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, MapPin, QrCode, Settings, Trash2 } from 'lucide-react'
import { propertiesAPI } from '../../services/api'

export default function PropertiesPage() {
  const [properties, setProperties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    loadProperties()
  }, [])

  const loadProperties = async () => {
    try {
      const data = await propertiesAPI.getAll()
      setProperties(data.properties)
    } catch (error) {
      console.error('Error loading properties:', error)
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
          <h1 className="text-3xl font-bold text-gray-900">Mes Logements</h1>
          <p className="text-gray-600 mt-2">Gérez vos propriétés et leurs assistants IA</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="btn-primary inline-flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Nouveau Logement</span>
        </button>
      </div>

      {properties.length === 0 ? (
        <div className="card text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Aucun logement pour le moment
            </h3>
            <p className="text-gray-600 mb-6">
              Créez votre premier logement pour commencer à utiliser Oulia
            </p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Créer mon premier logement</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property._id} property={property} onUpdate={loadProperties} />
          ))}
        </div>
      )}

      {showCreateModal && (
        <CreatePropertyModal
          onClose={() => setShowCreateModal(false)}
          onSuccess={() => {
            setShowCreateModal(false)
            loadProperties()
          }}
        />
      )}
    </div>
  )
}

function PropertyCard({ property, onUpdate }: any) {
  const [showQR, setShowQR] = useState(false)

  return (
    <div className="card hover:shadow-lg transition-shadow">
      {/* Image */}
      <div className="mb-4 h-48 bg-gray-200 rounded-lg overflow-hidden">
        {property.images && property.images[0] ? (
          <img
            src={property.images[0]}
            alt={property.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <MapPin className="h-12 w-12" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{property.name}</h3>
        <p className="text-gray-600 text-sm flex items-center">
          <MapPin className="h-4 w-4 mr-1" />
          {property.address.city}, {property.address.country}
        </p>
        <p className="text-gray-500 text-sm mt-2 line-clamp-2">{property.description}</p>
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <Link
          to={`/admin/properties/${property._id}`}
          className="flex-1 btn-primary text-center text-sm"
        >
          <Settings className="h-4 w-4 inline mr-1" />
          Gérer
        </Link>
        <button
          onClick={() => setShowQR(!showQR)}
          className="btn-secondary px-3"
        >
          <QrCode className="h-4 w-4" />
        </button>
      </div>

      {/* QR Code Modal */}
      {showQR && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <div className="text-center">
            <img src={property.qrCode} alt="QR Code" className="mx-auto w-48 h-48" />
            <p className="text-sm text-gray-600 mt-2">
              Scannez ce QR code pour accéder au chatbot
            </p>
            <a
              href={property.qrCode}
              download={`${property.name}-qr.png`}
              className="text-primary-600 text-sm hover:underline mt-2 inline-block"
            >
              Télécharger le QR code
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

function CreatePropertyModal({ onClose, onSuccess }: any) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'apartment',
    address: {
      street: '',
      city: '',
      country: '',
      postalCode: '',
    },
    checkIn: {
      instructions: '',
    },
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await propertiesAPI.create(formData)
      onSuccess()
    } catch (error) {
      console.error('Error creating property:', error)
      alert('Erreur lors de la création du logement')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Créer un nouveau logement</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom du logement
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="input-field"
              placeholder="Appartement Vue Mer"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="input-field"
            >
              <option value="apartment">Appartement</option>
              <option value="house">Maison</option>
              <option value="hotel">Hôtel</option>
              <option value="bnb">Chambre d'hôtes</option>
              <option value="villa">Villa</option>
              <option value="other">Autre</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              className="input-field"
              rows={3}
              placeholder="Décrivez votre logement..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ville</label>
              <input
                type="text"
                value={formData.address.city}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: { ...formData.address, city: e.target.value },
                  })
                }
                required
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Pays</label>
              <input
                type="text"
                value={formData.address.country}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    address: { ...formData.address, country: e.target.value },
                  })
                }
                required
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Instructions d'arrivée
            </label>
            <textarea
              value={formData.checkIn.instructions}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  checkIn: { instructions: e.target.value },
                })
              }
              required
              className="input-field"
              rows={3}
              placeholder="Expliquez comment accéder au logement..."
            />
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-secondary"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {loading ? 'Création...' : 'Créer le logement'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
