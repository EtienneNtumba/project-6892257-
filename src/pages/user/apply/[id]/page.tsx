import { useParams, useNavigate } from 'react-router-dom';
import { useState, useRef } from 'react';
import { getJobs } from '../../../../store/jobsStore';
import { useAuth } from '../../../../contexts/AuthContext';
import { useNotifications } from '../../../../contexts/NotificationsContext';
import Navbar from '../../../home/components/Navbar';
import Footer from '../../../home/components/Footer';

export default function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [submitted, setSubmitted] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoError, setPhotoError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // CV upload states
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState('');
  const cvInputRef = useRef<HTMLInputElement>(null);

  const jobs = getJobs();
  const job = jobs.find(j => j.id === id);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPhotoError('');
    if (!file) return;

    const allowedTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      setPhotoError('Format non supporté. Utilisez PNG, JPEG, JPG, WEBP ou GIF.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('La photo ne doit pas dépasser 5 Mo.');
      return;
    }

    setPhotoFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setPhotoPreview(ev.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    setPhotoPreview(null);
    setPhotoFile(null);
    setPhotoError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setCvError('');
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setCvError('Format non supporté. Seuls les fichiers PDF sont acceptés.');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setCvError('Le CV ne doit pas dépasser 10 Mo.');
      return;
    }

    setCvFile(file);
  };

  const handleRemoveCv = () => {
    setCvFile(null);
    setCvError('');
    if (cvInputRef.current) cvInputRef.current.value = '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const application = {
      id: Date.now(),
      jobId: id,
      jobTitle: job?.title,
      userId: user?.id,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      cvFileName: cvFile?.name || null,
      photoFileName: photoFile?.name || null,
    };
    const existingApplications = JSON.parse(localStorage.getItem('applications') || '[]');
    localStorage.setItem('applications', JSON.stringify([...existingApplications, application]));
    setSubmitted(true);
  };

  if (!user || user.role !== 'user') {
    navigate('/login');
    return null;
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Offre non trouvée</h1>
          <button onClick={() => navigate('/jobs')}
            className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold whitespace-nowrap cursor-pointer">
            Retour aux offres
          </button>
        </div>
        <Footer />
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-2xl mx-auto px-6 py-20">
          <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-checkbox-circle-fill text-5xl text-green-600"></i>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Candidature envoyée !</h1>
            <p className="text-lg text-gray-600 mb-8">
              Votre candidature pour <strong>{job.title}</strong> a été soumise avec succès.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => navigate('/user/applications')}
                className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-semibold whitespace-nowrap cursor-pointer">
                Voir mes candidatures
              </button>
              <button onClick={() => navigate('/jobs')}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-semibold whitespace-nowrap cursor-pointer">
                Retour aux offres
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-12">
        <button onClick={() => navigate(`/jobs/${id}`)}
          className="flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-8 font-medium cursor-pointer text-sm">
          <i className="ri-arrow-left-line"></i>
          <span>Retour à l&apos;offre</span>
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="border-l-4 border-teal-600 pl-6 mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Formulaire de candidature</h1>
            <p className="text-gray-600">{job.title}</p>
            <p className="text-sm text-gray-400 mt-0.5">{job.location} · {job.type}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">

            {/* Photo de profil */}
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i className="ri-camera-line text-teal-600"></i>Photo de profil
              </h2>
              <div className="flex items-start gap-6">
                {/* Aperçu */}
                <div className="flex-shrink-0">
                  {photoPreview ? (
                    <div className="relative w-28 h-28">
                      <img
                        src={photoPreview}
                        alt="Aperçu photo"
                        className="w-28 h-28 rounded-xl object-cover border-2 border-teal-200 shadow"
                      />
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer shadow"
                      >
                        <i className="ri-close-line text-xs"></i>
                      </button>
                    </div>
                  ) : (
                    <div className="w-28 h-28 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400">
                      <i className="ri-user-3-line text-3xl mb-1"></i>
                      <span className="text-xs">Aucune photo</span>
                    </div>
                  )}
                </div>

                {/* Zone de dépôt */}
                <div className="flex-1">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp,.gif,image/png,image/jpeg,image/jpg,image/webp,image/gif"
                    onChange={handlePhotoChange}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label
                    htmlFor="photo-upload"
                    className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-teal-300 rounded-xl bg-teal-50 hover:bg-teal-100 transition-colors cursor-pointer"
                  >
                    <i className="ri-upload-cloud-2-line text-2xl text-teal-500 mb-1"></i>
                    <span className="text-sm font-medium text-teal-700">
                      {photoFile ? photoFile.name : 'Cliquez pour uploader votre photo'}
                    </span>
                    <span className="text-xs text-teal-500 mt-0.5">PNG, JPG, JPEG, WEBP · Max 5 Mo</span>
                  </label>
                  {photoError && (
                    <p className="mt-2 text-xs text-red-500 flex items-center gap-1">
                      <i className="ri-error-warning-line"></i>{photoError}
                    </p>
                  )}
                  {photoFile && !photoError && (
                    <p className="mt-2 text-xs text-green-600 flex items-center gap-1">
                      <i className="ri-checkbox-circle-line"></i>
                      Photo sélectionnée : {(photoFile.size / 1024).toFixed(0)} Ko
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* CV Upload */}
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i className="ri-file-text-line text-teal-600"></i>Curriculum Vitae <span className="text-red-500">*</span>
              </h2>
              <div className="space-y-4">
                {cvFile ? (
                  <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border-2 border-teal-200">
                    <div className="w-14 h-14 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <i className="ri-file-pdf-line text-3xl text-teal-600"></i>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-800 truncate">{cvFile.name}</p>
                      <p className="text-sm text-gray-500">{(cvFile.size / 1024).toFixed(0)} Ko · PDF</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveCv}
                      className="w-9 h-9 bg-red-500 text-white rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors cursor-pointer flex-shrink-0"
                    >
                      <i className="ri-delete-bin-line text-lg"></i>
                    </button>
                  </div>
                ) : (
                  <div>
                    <input
                      ref={cvInputRef}
                      type="file"
                      accept=".pdf,application/pdf"
                      onChange={handleCvChange}
                      className="hidden"
                      id="cv-upload"
                      required
                    />
                    <label
                      htmlFor="cv-upload"
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-teal-300 rounded-xl bg-teal-50 hover:bg-teal-100 transition-colors cursor-pointer"
                    >
                      <i className="ri-upload-cloud-2-line text-3xl text-teal-500 mb-2"></i>
                      <span className="text-sm font-medium text-teal-700">
                        Cliquez pour uploader votre CV
                      </span>
                      <span className="text-xs text-teal-500 mt-1">Format PDF uniquement · Max 10 Mo</span>
                    </label>
                  </div>
                )}
                {cvError && (
                  <p className="text-xs text-red-500 flex items-center gap-1">
                    <i className="ri-error-warning-line"></i>{cvError}
                  </p>
                )}
                {cvFile && !cvError && (
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <i className="ri-checkbox-circle-line"></i>
                    CV sélectionné avec succès
                  </p>
                )}
              </div>
            </section>

            {/* Informations personnelles */}
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i className="ri-user-line text-teal-600"></i>Informations personnelles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Prénom', placeholder: 'Votre prénom', type: 'text', name: 'firstname' },
                  { label: 'Nom', placeholder: 'Votre nom', type: 'text', name: 'lastname' },
                  { label: 'Email', placeholder: 'votre@email.com', type: 'email', name: 'email' },
                  { label: 'Téléphone', placeholder: '+33 6 12 34 56 78', type: 'tel', name: 'phone' },
                  { label: 'Pays', placeholder: 'Votre pays', type: 'text', name: 'country' },
                  { label: 'Ville', placeholder: 'Votre ville', type: 'text', name: 'city' },
                ].map((field, i) => (
                  <div key={i}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      {field.label} <span className="text-red-500">*</span>
                    </label>
                    <input type={field.type} name={field.name} required placeholder={field.placeholder}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" />
                  </div>
                ))}
              </div>
            </section>

            {/* Expérience */}
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i className="ri-briefcase-line text-teal-600"></i>Expérience professionnelle
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Poste actuel / dernier poste <span className="text-red-500">*</span>
                  </label>
                  <input type="text" name="current_position" required placeholder="Ex: Coordinateur de projet santé"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Années d&apos;expérience <span className="text-red-500">*</span>
                  </label>
                  <select name="years_experience" required className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm cursor-pointer">
                    <option value="">Sélectionnez</option>
                    <option value="less_1">Moins d&apos;1 an</option>
                    <option value="1_2">1-2 ans</option>
                    <option value="2_5">2-5 ans</option>
                    <option value="5_10">5-10 ans</option>
                    <option value="10_plus">Plus de 10 ans</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Expérience pertinente pour ce poste <span className="text-red-500">*</span>
                  </label>
                  <textarea name="relevant_experience" required rows={4} maxLength={500}
                    placeholder="Décrivez vos expériences pertinentes..."
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm resize-none" />
                </div>
              </div>
            </section>

            {/* Lettre de motivation */}
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i className="ri-file-text-line text-teal-600"></i>Lettre de motivation
              </h2>
              <textarea name="cover_letter" required rows={6} maxLength={500}
                placeholder="Expliquez vos motivations et ce que vous pouvez apporter à ce poste... (min. 100 caractères)"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm resize-none" />
            </section>

            {/* Disponibilité */}
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <i className="ri-calendar-check-line text-teal-600"></i>Disponibilité
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Date de disponibilité <span className="text-red-500">*</span>
                  </label>
                  <input type="date" name="availability_date" required
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm cursor-pointer" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Prétentions salariales (€/mois) <span className="text-red-500">*</span>
                  </label>
                  <input type="text" name="salary_expectation" required placeholder="Ex: 4000-5000"
                    className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm" />
                </div>
              </div>
            </section>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-100">
              <button type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-8 py-3.5 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors text-base font-semibold whitespace-nowrap cursor-pointer shadow-lg">
                <i className="ri-send-plane-fill"></i>
                Envoyer ma candidature
              </button>
              <button type="button" onClick={() => navigate(`/jobs/${id}`)}
                className="px-8 py-3.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors text-base font-semibold whitespace-nowrap cursor-pointer">
                Annuler
              </button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
}