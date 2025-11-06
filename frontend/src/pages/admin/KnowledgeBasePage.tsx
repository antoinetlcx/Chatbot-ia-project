import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Plus, FileText, Image, Video, Trash2 } from 'lucide-react'
import { knowledgeAPI } from '../../services/api'

export default function KnowledgeBasePage() {
  const { id } = useParams()
  const [knowledge, setKnowledge] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    loadKnowledge()
  }, [id])

  const loadKnowledge = async () => {
    try {
      const data = await knowledgeAPI.getByProperty(id!)
      setKnowledge(data.knowledge)
    } catch (error) {
      console.error('Error loading knowledge:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (knowledgeId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cet élément ?')) return

    try {
      await knowledgeAPI.delete(knowledgeId)
      loadKnowledge()
    } catch (error) {
      console.error('Error deleting knowledge:', error)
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
      <Link
        to={`/admin/properties/${id}`}
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Retour au logement
      </Link>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Base de Connaissances</h1>
          <p className="text-gray-600 mt-2">
            Gérez les fichiers et informations pour votre assistant IA
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="btn-primary inline-flex items-center space-x-2"
        >
          <Plus className="h-5 w-5" />
          <span>Ajouter</span>
        </button>
      </div>

      {knowledge.length === 0 ? (
        <div className="card text-center py-12">
          <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Aucune information pour le moment
          </h3>
          <p className="text-gray-600 mb-6">
            Commencez par ajouter des documents, images ou informations
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Ajouter ma première information</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {knowledge.map((item) => (
            <KnowledgeCard key={item._id} item={item} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {showModal && (
        <AddKnowledgeModal
          propertyId={id!}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false)
            loadKnowledge()
          }}
        />
      )}
    </div>
  )
}

function KnowledgeCard({ item, onDelete }: any) {
  const getIcon = () => {
    switch (item.type) {
      case 'image':
        return <Image className="h-8 w-8" />
      case 'video':
        return <Video className="h-8 w-8" />
      default:
        return <FileText className="h-8 w-8" />
    }
  }

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="text-primary-600">{getIcon()}</div>
        <button
          onClick={() => onDelete(item._id)}
          className="text-red-600 hover:text-red-700"
        >
          <Trash2 className="h-5 w-5" />
        </button>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
      <p className="text-gray-600 text-sm mb-3 line-clamp-3">{item.content}</p>
      <div className="flex items-center space-x-2">
        <span className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full">
          {item.category}
        </span>
        <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
          {item.type}
        </span>
      </div>
    </div>
  )
}

function AddKnowledgeModal({ propertyId, onClose, onSuccess }: any) {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'text',
    category: 'other',
  })
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const data = new FormData()
      data.append('propertyId', propertyId)
      data.append('title', formData.title)
      data.append('content', formData.content)
      data.append('type', formData.type)
      data.append('category', formData.category)
      if (file) {
        data.append('file', file)
      }

      await knowledgeAPI.create(data)
      onSuccess()
    } catch (error) {
      console.error('Error creating knowledge:', error)
      alert("Erreur lors de l'ajout")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Ajouter une information</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Titre</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              className="input-field"
              placeholder="Ex: Comment utiliser la climatisation"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="input-field"
              >
                <option value="text">Texte</option>
                <option value="pdf">PDF</option>
                <option value="image">Image</option>
                <option value="video">Vidéo</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="input-field"
              >
                <option value="appliances">Appareils</option>
                <option value="wifi">Wi-Fi</option>
                <option value="rules">Règles</option>
                <option value="local-info">Informations locales</option>
                <option value="emergency">Urgence</option>
                <option value="other">Autre</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Contenu</label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              required
              className="input-field"
              rows={4}
              placeholder="Décrivez l'information..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fichier (optionnel)
            </label>
            <input
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="input-field"
            />
          </div>

          <div className="flex space-x-4 pt-4">
            <button type="button" onClick={onClose} className="flex-1 btn-secondary">
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {loading ? 'Ajout...' : 'Ajouter'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
