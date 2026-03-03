import { useState } from 'react';

interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  position: string;
  appliedDate: string;
  status: string;
  region: string;
  experience: string;
}

interface Props {
  candidates: Candidate[];
  onSelectCandidate: (id: string) => void;
}

export default function CandidatesTable({ candidates, onSelectCandidate }: Props) {
  const [actionCandidate, setActionCandidate] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState<{ id: string; action: 'select' | 'reject' } | null>(null);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium whitespace-nowrap">En attente</span>;
      case 'selected':
        return <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium whitespace-nowrap">Sélectionné</span>;
      case 'rejected':
        return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium whitespace-nowrap">Rejeté</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium whitespace-nowrap">{status}</span>;
    }
  };

  const handleAction = (id: string, action: 'select' | 'reject') => {
    setShowConfirm({ id, action });
  };

  const confirmAction = () => {
    if (showConfirm) {
      // Ici, vous pouvez ajouter la logique pour mettre à jour le statut
      console.log(`Action ${showConfirm.action} confirmée pour le candidat ${showConfirm.id}`);
      setShowConfirm(null);
      setActionCandidate(null);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Candidat</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Poste</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Région</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Expérience</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {candidates.map((candidate) => (
                <tr key={candidate.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-800">{candidate.firstName} {candidate.lastName}</p>
                      <p className="text-sm text-gray-500">{candidate.email}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{candidate.position}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{candidate.region}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{candidate.experience}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 whitespace-nowrap">
                    {new Date(candidate.appliedDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4">{getStatusBadge(candidate.status)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 relative">
                      <button
                        onClick={() => onSelectCandidate(candidate.id)}
                        className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                        title="Voir le détail"
                      >
                        <i className="ri-eye-line text-lg"></i>
                      </button>
                      
                      {candidate.status === 'pending' && (
                        <>
                          <button
                            onClick={() => setActionCandidate(actionCandidate === candidate.id ? null : candidate.id)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                            title="Actions"
                          >
                            <i className="ri-more-2-fill text-lg"></i>
                          </button>

                          {actionCandidate === candidate.id && (
                            <div className="absolute right-0 top-10 bg-white border border-gray-200 rounded-lg shadow-xl z-10 py-2 min-w-[160px]">
                              <button
                                onClick={() => handleAction(candidate.id, 'select')}
                                className="w-full px-4 py-2 text-left text-sm text-emerald-700 hover:bg-emerald-50 flex items-center gap-2 cursor-pointer whitespace-nowrap"
                              >
                                <i className="ri-checkbox-circle-line"></i>
                                Sélectionner
                              </button>
                              <button
                                onClick={() => handleAction(candidate.id, 'reject')}
                                className="w-full px-4 py-2 text-left text-sm text-red-700 hover:bg-red-50 flex items-center gap-2 cursor-pointer whitespace-nowrap"
                              >
                                <i className="ri-close-circle-line"></i>
                                Rejeter
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {candidates.length === 0 && (
          <div className="text-center py-12">
            <i className="ri-user-search-line text-6xl text-gray-300 mb-4"></i>
            <p className="text-gray-500 text-lg">Aucun candidat trouvé</p>
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center mb-6">
              <div className={`w-16 h-16 ${showConfirm.action === 'select' ? 'bg-emerald-100' : 'bg-red-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <i className={`${showConfirm.action === 'select' ? 'ri-checkbox-circle-line text-emerald-600' : 'ri-close-circle-line text-red-600'} text-3xl`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {showConfirm.action === 'select' ? 'Sélectionner ce candidat ?' : 'Rejeter ce candidat ?'}
              </h3>
              <p className="text-gray-600">
                {showConfirm.action === 'select' 
                  ? 'Le candidat sera notifié de sa sélection par email.'
                  : 'Le candidat sera notifié du rejet de sa candidature.'}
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
                onClick={confirmAction}
                className={`flex-1 px-4 py-3 ${showConfirm.action === 'select' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-red-600 hover:bg-red-700'} text-white rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap`}
              >
                Confirmer
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
