import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function IssuesPage() {
  const { id } = useParams()

  return (
    <div>
      <Link
        to={`/admin/properties/${id}`}
        className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-5 w-5 mr-2" />
        Retour au logement
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Problèmes Signalés</h1>
        <p className="text-gray-600 mt-2">
          Gérez les problèmes signalés par vos voyageurs
        </p>
      </div>

      <div className="card text-center py-12">
        <p className="text-gray-600">Page des problèmes en cours de développement...</p>
      </div>
    </div>
  )
}
