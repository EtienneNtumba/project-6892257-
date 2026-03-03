import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import Navbar from '../../home/components/Navbar';
import Footer from '../../home/components/Footer';

export default function UserProfile() {
  const navigate = useNavigate();
  const { user, updateUser, loading } = useAuth();

  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    phone: user?.phone || '',
    country: user?.country || '',
    specialty: user?.specialty || '',
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) { navigate('/login'); return null; }

  const fullName = `${user.firstName} ${user.lastName}`;
  const initials = `${user.firstName?.charAt(0) ?? ''}${user.lastName?.charAt(0) ?? ''}`.toUpperCase();

  const handleSave = async () => {
    await updateUser({ ...user, ...formData });
    setEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl font-bold">
            {initials}
          </div>
          <h2 className="text-3xl font-bold mb-2">{fullName}</h2>
          <p className="text-teal-100 text-lg">{user.specialty || 'Candidat'}</p>
          <p className="text-teal-100 text-sm mt-1">{user.email}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Informations personnelles</h3>
            <button
              onClick={() => editing ? handleSave() : setEditing(true)}
              className="px-5 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium cursor-pointer"
            >
              {editing ? 'Sauvegarder' : 'Modifier'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1">Prénom</label>
              <p className="text-gray-900 text-lg">{user.firstName}</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1">Nom</label>
              <p className="text-gray-900 text-lg">{user.lastName}</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1">Email</label>
              <p className="text-gray-900 text-lg">{user.email}</p>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1">Rôle</label>
              <span className="px-3 py-1 bg-teal-100 text-teal-700 rounded-full text-sm font-semibold">
                {user.role === 'staff' ? 'Staff OMS' : 'Candidat'}
              </span>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1">Téléphone</label>
              {editing
                ? <input value={formData.phone} onChange={e => setFormData(p => ({...p, phone: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" />
                : <p className="text-gray-900 text-lg">{user.phone || '—'}</p>
              }
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-1">Pays</label>
              {editing
                ? <input value={formData.country} onChange={e => setFormData(p => ({...p, country: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" />
                : <p className="text-gray-900 text-lg">{user.country || '—'}</p>
              }
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-500 mb-1">Spécialité</label>
              {editing
                ? <input value={formData.specialty} onChange={e => setFormData(p => ({...p, specialty: e.target.value}))} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500" />
                : <p className="text-gray-900 text-lg">{user.specialty || '—'}</p>
              }
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100 flex gap-4">
            <button onClick={() => navigate('/user/applications')} className="px-5 py-2 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 font-medium cursor-pointer">
              <i className="ri-file-list-line mr-2"></i>Mes candidatures
            </button>
            <button onClick={() => navigate('/jobs')} className="px-5 py-2 bg-teal-50 text-teal-700 rounded-lg hover:bg-teal-100 font-medium cursor-pointer">
              <i className="ri-briefcase-line mr-2"></i>Voir les offres
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
