import { useState } from 'react';

interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  region: string;
  position: string;
  appliedDate: string;
  status: string;
  experience: string;
  education: string;
  languages: string[];
  availability: string;
  salary: string;
  motivation: string;
  cv: string;
  specialty: string;
  cvFileName?: string;
  photoFileName?: string;
}

interface Props {
  candidate: Candidate;
  onBack: () => void;
}

export default function CandidateDetail({ candidate, onBack }: Props) {
  const [showConfirm, setShowConfirm] = useState<'select' | 'reject' | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-4 py-2 bg-amber-100 text-amber-700 rounded-full text-sm font-medium whitespace-nowrap">En attente</span>;
      case 'selected':
        return <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium whitespace-nowrap">Sélectionné</span>;
      case 'rejected':
        return <span className="px-4 py-2 bg-red-100 text-red-700 rounded-full text-sm font-medium whitespace-nowrap">Rejeté</span>;
      default:
        return <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium whitespace-nowrap">{status}</span>;
    }
  };

  const handleAction = (action: 'select' | 'reject') => {
    console.log(`Action ${action} confirmée pour le candidat ${candidate.id}`);
    setShowConfirm(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-700 to-amber-600 text-white px-8 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-white hover:text-emerald-100 mb-4 cursor-pointer whitespace-nowrap"
        >
          <i className="ri-arrow-left-line text-xl"></i>
          <span className="font-medium">Retour à la liste</span>
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2">{candidate.firstName} {candidate.lastName}</h1>
            <p className="text-emerald-50 text-lg">{candidate.position}</p>
          </div>
          <div>{getStatusBadge(candidate.status)}</div>
        </div>
      </div>

      <div className="px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Personal Information */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <i className="ri-user-line text-emerald-600"></i>
                Informations Personnelles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="font-medium text-gray-800">{candidate.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Téléphone</p>
                  <p className="font-medium text-gray-800">{candidate.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pays</p>
                  <p className="font-medium text-gray-800">{candidate.country}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Région</p>
                  <p className="font-medium text-gray-800">{candidate.region}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Spécialité</p>
                  <p className="font-medium text-gray-800">{candidate.specialty}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Date de candidature</p>
                  <p className="font-medium text-gray-800">
                    {new Date(candidate.appliedDate).toLocaleDateString('fr-FR', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
            </div>

            {/* Professional Background */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <i className="ri-briefcase-line text-emerald-600"></i>
                Parcours Professionnel
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Formation</p>
                  <p className="font-medium text-gray-800">{candidate.education}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Expérience</p>
                  <p className="font-medium text-gray-800">{candidate.experience}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Langues</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {candidate.languages.map((lang, index) => (
                      <span key={index} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium whitespace-nowrap">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Motivation */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                <i className="ri-message-3-line text-emerald-600"></i>
                Lettre de Motivation
              </h2>
              <p className="text-gray-700 leading-relaxed">{candidate.motivation}</p>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                <i className="ri-folder-line text-emerald-600"></i>
                Documents
              </h2>
              <div className="space-y-3">
                {/* CV */}
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                    <i className="ri-file-pdf-line text-2xl text-emerald-600"></i>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{candidate.cvFileName || candidate.cv}</p>
                    <p className="text-sm text-gray-500">Curriculum Vitae · PDF</p>
                  </div>
                  <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap">
                    <i className="ri-download-line mr-2"></i>
                    Télécharger
                  </button>
                </div>

                {/* Photo */}
                {candidate.photoFileName && (
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center">
                      <i className="ri-image-line text-2xl text-teal-600"></i>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{candidate.photoFileName}</p>
                      <p className="text-sm text-gray-500">Photo de profil</p>
                    </div>
                    <button className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap">
                      <i className="ri-download-line mr-2"></i>
                      Télécharger
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Info & Actions */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Informations Rapides</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                    <i className="ri-calendar-line text-emerald-600"></i>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Disponibilité</p>
                    <p className="font-medium text-gray-800">{candidate.availability}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                    <i className="ri-money-dollar-circle-line text-amber-600"></i>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Prétentions salariales</p>
                    <p className="font-medium text-gray-800">{candidate.salary}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            {candidate.status === 'pending' && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setShowConfirm('select')}
                    className="w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-checkbox-circle-line text-xl"></i>
                    Sélectionner le candidat
                  </button>
                  <button
                    onClick={() => setShowConfirm('reject')}
                    className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-close-circle-line text-xl"></i>
                    Rejeter la candidature
                  </button>
                </div>
              </div>
            )}

            {candidate.status === 'selected' && (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <i className="ri-checkbox-circle-fill text-2xl text-emerald-600"></i>
                  <h3 className="text-lg font-bold text-emerald-800">Candidat Sélectionné</h3>
                </div>
                <p className="text-sm text-emerald-700">Ce candidat a été sélectionné pour le poste.</p>
              </div>
            )}

            {candidate.status === 'rejected' && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <i className="ri-close-circle-fill text-2xl text-red-600"></i>
                  <h3 className="text-lg font-bold text-red-800">Candidature Rejetée</h3>
                </div>
                <p className="text-sm text-red-700">Cette candidature a été rejetée.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className={`w-16 h-16 ${showConfirm === 'select' ? 'bg-emerald-100' : 'bg-red-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <i className={`${showConfirm === 'select' ? 'ri-checkbox-circle-line text-emerald-600' : 'ri-close-circle-line text-red-600'} text-3xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {showConfirm === 'select' ? 'Sélectionner ce candidat ?' : 'Rejeter ce candidat ?'}
              </h3>
              <p className="text-gray-600">
                {showConfirm === 'select' 
                  ? `${candidate.firstName} ${candidate.lastName} sera notifié(e) de sa sélection par email.`
                  : `${candidate.firstName} ${candidate.lastName} sera notifié(e) du rejet de sa candidature.`}
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(null)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Annuler
              </button>
              <button
                onClick={() => handleAction(showConfirm)}
                className={`flex-1 px-4 py-3 ${showConfirm === 'select' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'} text-white rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap`}
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}