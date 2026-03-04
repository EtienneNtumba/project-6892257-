import { useParams, useNavigate } from 'react-router-dom';
import { useState, useRef } from 'react';
import { useJobs } from '../../../../store/jobsStore';
import { useAuth } from '../../../../contexts/AuthContext';
import Navbar from '../../../home/components/Navbar';
import Footer from '../../../home/components/Footer';
import { submitApplication, uploadApplicationFile } from '../../../../services/applications';

// ── Composant upload fichier ─────────────────────────────────
function FileZone({ id, label, hint, accept, file, error, onFile, onRemove, icon = 'ri-upload-cloud-2-line' }:
  { id: string; label: string; hint: string; accept: string; file: File | null; error: string;
    onFile: (f: File) => void; onRemove: () => void; icon?: string; }) {
  return (
    <div>
      {file ? (
        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border-2 border-teal-200">
          <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <i className="ri-file-line text-xl text-teal-600"></i>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-sm text-gray-800 truncate">{file.name}</p>
            <p className="text-xs text-gray-400">{(file.size / 1024).toFixed(0)} Ko</p>
          </div>
          <button type="button" onClick={onRemove}
            className="w-7 h-7 bg-red-500 text-white rounded-lg flex items-center justify-center hover:bg-red-600 cursor-pointer flex-shrink-0">
            <i className="ri-close-line text-sm"></i>
          </button>
        </div>
      ) : (
        <>
          <input id={id} type="file" accept={accept} className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) onFile(f); }} />
          <label htmlFor={id}
            className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-teal-300 rounded-xl bg-teal-50 hover:bg-teal-100 cursor-pointer transition-colors">
            <i className={`${icon} text-xl text-teal-500 mb-1`}></i>
            <span className="text-xs font-semibold text-teal-700">{label}</span>
            <span className="text-xs text-teal-400">{hint}</span>
          </label>
        </>
      )}
      {error && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><i className="ri-error-warning-line"></i>{error}</p>}
      {file && !error && <p className="mt-1 text-xs text-green-600 flex items-center gap-1"><i className="ri-checkbox-circle-line"></i>Fichier sélectionné</p>}
    </div>
  );
}

// ── Composant oui/non + détail ───────────────────────────────
function YesNo({ name, label }: { name: string; label: string }) {
  const [val, setVal] = useState('');
  return (
    <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
      <p className="text-sm font-semibold text-gray-800 mb-3">{label}</p>
      <div className="flex gap-6 mb-3">
        {['Oui', 'Non'].map(opt => (
          <label key={opt} className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name={name} value={opt} checked={val === opt}
              onChange={() => setVal(opt)} className="w-4 h-4 accent-teal-600" />
            <span className="text-sm text-gray-700 font-medium">{opt}</span>
          </label>
        ))}
      </div>
      {val === 'Oui' && (
        <textarea name={`${name}_detail`} rows={3}
          placeholder="Décrivez votre expérience : organisation, rôle, durée, zone géographique..."
          className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent resize-none" />
      )}
    </div>
  );
}

// ── Page principale ──────────────────────────────────────────
export default function ApplyJob() {
  const { id }    = useParams();
  const navigate  = useNavigate();
  const { user }  = useAuth();
  const { jobs, loading: jobsLoading } = useJobs();
  const job = jobs.find(j => String(j.id) === String(id));

  const [photoFile,   setPhotoFile]   = useState<File | null>(null);
  const [photoPreview,setPhotoPreview]= useState<string | null>(null);
  const [photoError,  setPhotoError]  = useState('');
  const [cvFile,      setCvFile]      = useState<File | null>(null);
  const [cvError,     setCvError]     = useState('');
  const [diplomaFile, setDiplomaFile] = useState<File | null>(null);
  const [diplomaError,setDiplomaError]= useState('');
  const [motivFile,   setMotivFile]   = useState<File | null>(null);
  const [motivError,  setMotivError]  = useState('');
  const [motivMode,   setMotivMode]   = useState<'write'|'upload'>('write');
  const [submitted,   setSubmitted]   = useState(false);
  const [submitting,  setSubmitting]  = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handlePhoto = (file: File) => {
    if (!['image/png','image/jpeg','image/jpg','image/webp'].includes(file.type))
      return setPhotoError('Format non supporté (PNG, JPG, WEBP).');
    if (file.size > 5*1024*1024) return setPhotoError('Max 5 Mo.');
    setPhotoError(''); setPhotoFile(file);
    const r = new FileReader();
    r.onload = e => setPhotoPreview(e.target?.result as string);
    r.readAsDataURL(file);
  };

  const safeUpload = async (file: File | null, bucket: 'cvs'|'photos') => {
    if (!file || !user) return '';
    try { return await uploadApplicationFile(user.id, file, bucket); } catch { return ''; }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !job) return;
    setSubmitting(true); setSubmitError('');
    try {
      const data       = new FormData(e.target as HTMLFormElement);
      const cvUrl      = await safeUpload(cvFile,     'cvs');
      const photoUrl   = await safeUpload(photoFile,  'photos');
      const diplomaUrl = await safeUpload(diplomaFile,'cvs');
      const motivUrl   = motivMode === 'upload' ? await safeUpload(motivFile, 'cvs') : '';

      await submitApplication({
        user_id:           user.id,
        job_id:            Number(job.id),
        first_name:        data.get('firstname')        as string,
        last_name:         data.get('lastname')         as string,
        email:             (data.get('email') as string) || user.email,
        phone:             data.get('phone')            as string,
        country:           data.get('country')          as string,
        city:              data.get('city')             as string,
        current_position:  data.get('current_position') as string,
        experience_years:  data.get('years_experience') as string,
        education_level:   data.get('education_level')  as string,
        availability_date: data.get('availability_date')as string,
        salary_expectation:data.get('salary_expectation')as string,
        cover_letter:      motivMode === 'write'
                             ? (data.get('cover_letter') as string)
                             : motivUrl,
        cv_url:            cvUrl      || null,
        photo_url:         photoUrl   || null,
        diploma_url:       diplomaUrl || null,
        ref1_name:         data.get('ref1_name')   as string,
        ref1_title:        data.get('ref1_title')  as string,
        ref1_email:        data.get('ref1_email')  as string,
        ref1_phone:        data.get('ref1_phone')  as string,
        ref2_name:         data.get('ref2_name')   as string,
        ref2_title:        data.get('ref2_title')  as string,
        ref2_email:        data.get('ref2_email')  as string,
        ref2_phone:        data.get('ref2_phone')  as string,
        exp_polio:         data.get('exp_polio')        as string,
        exp_polio_detail:  data.get('exp_polio_detail') as string,
        exp_routine:       data.get('exp_routine')      as string,
        exp_routine_detail:data.get('exp_routine_detail')as string,
        exp_other_disease: data.get('exp_other_disease')as string,
        exp_other_detail:  data.get('exp_other_detail') as string,
      } as any, []);
      setSubmitted(true);
    } catch (err: any) {
      setSubmitError(err?.message || 'Erreur lors de la soumission. Réessayez.');
    } finally { setSubmitting(false); }
  };

  if (!user) { navigate('/login'); return null; }
  if (jobsLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
  if (!job) return (
    <div className="min-h-screen bg-gray-50"><Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Offre non trouvée</h1>
        <button onClick={() => navigate('/jobs')} className="px-6 py-3 bg-teal-600 text-white rounded-lg font-semibold cursor-pointer">
          Retour aux offres
        </button>
      </div><Footer />
    </div>
  );
  if (submitted) return (
    <div className="min-h-screen bg-gray-50"><Navbar />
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
              className="px-6 py-3 bg-teal-600 text-white rounded-lg font-semibold cursor-pointer hover:bg-teal-700">
              Voir mes candidatures
            </button>
            <button onClick={() => navigate('/jobs')}
              className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold cursor-pointer hover:bg-gray-200">
              Retour aux offres
            </button>
          </div>
        </div>
      </div><Footer />
    </div>
  );

  const inp = 'w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm';

  const Card = ({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
        <div className="w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
          <i className={`${icon} text-teal-600 text-sm`}></i>
        </div>
        <h2 className="text-base font-bold text-gray-900">{title}</h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10">
        <button onClick={() => navigate(`/jobs/${id}`)}
          className="flex items-center gap-2 text-teal-600 hover:text-teal-700 mb-6 font-medium cursor-pointer text-sm">
          <i className="ri-arrow-left-line"></i> Retour à l'offre
        </button>

        <div className="bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-2xl p-6 mb-6">
          <h1 className="text-2xl font-bold mb-1">Formulaire de candidature</h1>
          <p className="text-teal-100 text-sm">{job.title} · {job.location} · {job.type}</p>
          <div className="flex flex-wrap gap-3 mt-3 text-xs text-teal-200">
            <span><i className="ri-checkbox-circle-line mr-1"></i>7 sections à compléter</span>
            <span><i className="ri-time-line mr-1"></i>~10 minutes</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* 1 – Documents */}
          <Card icon="ri-folder-line" title="1. Documents">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Photo */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Photo de profil</p>
                {photoPreview ? (
                  <div className="relative">
                    <img src={photoPreview} alt="Photo" className="w-full h-24 object-cover rounded-xl border-2 border-teal-200" />
                    <button type="button" onClick={() => { setPhotoFile(null); setPhotoPreview(null); }}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center cursor-pointer text-xs">
                      <i className="ri-close-line"></i>
                    </button>
                  </div>
                ) : (
                  <>
                    <input id="photo-up" type="file" accept="image/*" className="hidden"
                      onChange={e => { const f = e.target.files?.[0]; if (f) handlePhoto(f); }} />
                    <label htmlFor="photo-up"
                      className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-teal-300 rounded-xl bg-teal-50 hover:bg-teal-100 cursor-pointer">
                      <i className="ri-camera-line text-xl text-teal-500"></i>
                      <span className="text-xs font-medium text-teal-700 mt-1">Photo</span>
                      <span className="text-xs text-teal-400">JPG, PNG · 5 Mo</span>
                    </label>
                  </>
                )}
                {photoError && <p className="text-xs text-red-500 mt-1">{photoError}</p>}
              </div>
              {/* CV */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">CV <span className="text-red-500">*</span></p>
                <FileZone id="cv-up" label="Uploader CV" hint="PDF · Max 10 Mo" accept=".pdf"
                  file={cvFile} error={cvError}
                  onFile={f => { if (f.type !== 'application/pdf') return setCvError('PDF uniquement.'); setCvError(''); setCvFile(f); }}
                  onRemove={() => setCvFile(null)} />
              </div>
              {/* Diplôme */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">Diplôme <span className="text-red-500">*</span></p>
                <FileZone id="diploma-up" label="Uploader Diplôme" hint="PDF ou image · 10 Mo" accept=".pdf,.jpg,.jpeg,.png"
                  file={diplomaFile} error={diplomaError}
                  onFile={f => {
                    const ok = ['application/pdf','image/jpeg','image/png','image/jpg'].includes(f.type);
                    if (!ok) return setDiplomaError('PDF ou image uniquement.');
                    setDiplomaError(''); setDiplomaFile(f);
                  }}
                  onRemove={() => setDiplomaFile(null)}
                  icon="ri-graduation-cap-line" />
              </div>
            </div>
          </Card>

          {/* 2 – Infos personnelles */}
          <Card icon="ri-user-line" title="2. Informations personnelles">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { label: 'Prénom *',    name: 'firstname', type: 'text',  placeholder: 'Votre prénom' },
                { label: 'Nom *',       name: 'lastname',  type: 'text',  placeholder: 'Votre nom' },
                { label: 'Email *',     name: 'email',     type: 'email', placeholder: 'votre@email.com', def: user.email },
                { label: 'Téléphone *', name: 'phone',     type: 'tel',   placeholder: '+243 XXX XXX XXX' },
                { label: 'Pays *',      name: 'country',   type: 'text',  placeholder: 'Votre pays' },
                { label: 'Ville *',     name: 'city',      type: 'text',  placeholder: 'Votre ville' },
              ].map((f, i) => (
                <div key={i}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">{f.label}</label>
                  <input type={f.type} name={f.name} required placeholder={f.placeholder}
                    defaultValue={f.def || ''} className={inp} />
                </div>
              ))}
            </div>
          </Card>

          {/* 3 – Expérience pro */}
          <Card icon="ri-briefcase-line" title="3. Expérience professionnelle">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Poste actuel / dernier poste *</label>
                <input type="text" name="current_position" required placeholder="Ex: Coordinateur santé publique" className={inp} />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Années d'expérience *</label>
                  <select name="years_experience" required className={`${inp} cursor-pointer`}>
                    <option value="">Sélectionnez</option>
                    {["Moins d'1 an","1-2 ans","2-5 ans","5-10 ans","Plus de 10 ans"].map(v => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Niveau d'études</label>
                  <select name="education_level" className={`${inp} cursor-pointer`}>
                    <option value="">Sélectionnez</option>
                    {["Baccalauréat","Licence / Bachelor","Master","Doctorat / PhD","Autre"].map(v => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Expérience pertinente *</label>
                <textarea name="relevant_experience" required rows={3}
                  placeholder="Décrivez vos expériences en lien direct avec ce poste..."
                  className={`${inp} resize-none`} />
              </div>
            </div>
          </Card>

          {/* 4 – Expérience vaccination */}
          <Card icon="ri-syringe-line" title="4. Expérience en vaccination & santé publique">
            <div className="space-y-4">
              <YesNo
                name="exp_polio"
                label="Avez-vous une expérience dans la lutte contre la Polio ? (campagnes, surveillance, vaccination antipolio)"
              />
              <YesNo
                name="exp_routine"
                label="Avez-vous une expérience dans la vaccination de routine ? (PEV, stratégie avancée, mobilisation communautaire)"
              />
              <YesNo
                name="exp_other_disease"
                label="Avez-vous une expérience dans la lutte contre d'autres maladies évitables ? (Rougeole, Choléra, Méningite, Fièvre Jaune, etc.)"
              />
            </div>
          </Card>

          {/* 5 – Lettre de motivation */}
          <Card icon="ri-file-text-line" title="5. Lettre de motivation">
            <div className="flex gap-2 mb-4">
              {[
                { key: 'write',  icon: 'ri-edit-line',     label: 'Rédiger' },
                { key: 'upload', icon: 'ri-upload-2-line', label: 'Uploader un fichier PDF' },
              ].map(m => (
                <button key={m.key} type="button" onClick={() => setMotivMode(m.key as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-all ${
                    motivMode === m.key ? 'bg-teal-600 text-white shadow-sm' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}>
                  <i className={m.icon}></i>{m.label}
                </button>
              ))}
            </div>
            {motivMode === 'write' ? (
              <textarea name="cover_letter" required rows={8}
                placeholder="Expliquez vos motivations, pourquoi vous souhaitez rejoindre l'équipe OMS Polio, et ce que vous pouvez apporter..."
                className={`${inp} resize-none`} />
            ) : (
              <FileZone id="motiv-up" label="Uploader votre lettre de motivation" hint="PDF uniquement · Max 5 Mo"
                accept=".pdf" file={motivFile} error={motivError}
                onFile={f => { if (f.type !== 'application/pdf') return setMotivError('PDF uniquement.'); setMotivError(''); setMotivFile(f); }}
                onRemove={() => setMotivFile(null)} icon="ri-file-text-line" />
            )}
          </Card>

          {/* 6 – Références */}
          <Card icon="ri-contacts-line" title="6. Références professionnelles">
            <div className="space-y-5">
              {[
                { n: 1, required: true },
                { n: 2, required: false },
              ].map(({ n, required }) => (
                <div key={n} className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-7 h-7 bg-teal-600 text-white rounded-full flex items-center justify-center text-xs font-bold">{n}</span>
                    <p className="text-sm font-semibold text-gray-800">
                      Référence {n}
                      {required
                        ? <span className="text-red-500 ml-1">*</span>
                        : <span className="text-gray-400 text-xs ml-2">(optionnel)</span>
                      }
                    </p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { label: 'Nom complet',          name: `ref${n}_name`,  type: 'text',  placeholder: 'Dr. Jean Dupont' },
                      { label: 'Titre / Organisation', name: `ref${n}_title`, type: 'text',  placeholder: 'Directeur OMS Kinshasa' },
                      { label: 'Email professionnel',  name: `ref${n}_email`, type: 'email', placeholder: 'jean.dupont@oms.org' },
                      { label: 'Téléphone',             name: `ref${n}_phone`, type: 'tel',   placeholder: '+243 XXX XXX XXX' },
                    ].map((f, i) => (
                      <div key={i}>
                        <label className="block text-xs font-medium text-gray-600 mb-1">{f.label}</label>
                        <input type={f.type} name={f.name} required={required && i < 2}
                          placeholder={f.placeholder} className={inp} />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 7 – Disponibilité */}
          <Card icon="ri-calendar-check-line" title="7. Disponibilité & Prétentions salariales">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Date de disponibilité *</label>
                <input type="date" name="availability_date" required className={`${inp} cursor-pointer`} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Prétentions salariales (USD/mois) *</label>
                <input type="text" name="salary_expectation" required placeholder="Ex: 3500-5000" className={inp} />
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            {submitError && (
              <div className="flex items-center gap-2 bg-red-50 text-red-700 text-sm px-4 py-3 rounded-lg mb-4 border border-red-200">
                <i className="ri-error-warning-line flex-shrink-0"></i>{submitError}
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-3">
              <button type="submit" disabled={submitting}
                className="flex-1 flex items-center justify-center gap-2 px-8 py-3.5 bg-teal-600 text-white rounded-xl hover:bg-teal-700 text-base font-semibold cursor-pointer shadow-lg disabled:opacity-60 transition-all">
                <i className={`ri-${submitting ? 'loader-4-line animate-spin' : 'send-plane-fill'}`}></i>
                {submitting ? 'Envoi en cours...' : 'Envoyer ma candidature'}
              </button>
              <button type="button" onClick={() => navigate(`/jobs/${id}`)}
                className="px-8 py-3.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 text-base font-semibold cursor-pointer">
                Annuler
              </button>
            </div>
          </div>

        </form>
      </div>
      <Footer />
    </div>
  );
}
