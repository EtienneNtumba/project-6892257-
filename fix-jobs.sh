#!/bin/bash
# fix-jobs.sh

SRC="/Users/etiennekabongo/Downloads/project-6892257/src"

echo "🔧 Fix 1 — Traductions staff.jobs..."

node -e "
const fs = require('fs');
const path = '$SRC/i18n/local/fr/index.ts';
let content = fs.readFileSync(path, 'utf8');

// Supprime les anciennes clés staff.jobs si elles existent
content = content.replace(/\s*\/\/ staff\.jobs.*?(?=\n\s*'[^s]|\n\s*\/\/(?!\s*staff\.jobs)|\n};)/gs, '');

const keys = \`
  // staff.jobs
  'staff.jobs': 'Offres d\\'emploi',
  'staff.jobs.title': 'Gestion des Offres',
  'staff.jobs.subtitle': 'Créez et gérez les offres publiées sur la plateforme',
  'staff.jobs.publishNew': 'Publier une offre',
  'staff.jobs.totalJobs': 'Total offres',
  'staff.jobs.openJobs': 'Ouvertes',
  'staff.jobs.urgentJobs': 'Urgentes',
  'staff.jobs.closedJobs': 'Fermées',
  'staff.jobs.searchPlaceholder': 'Rechercher une offre...',
  'staff.jobs.allStatus': 'Tous les statuts',
  'staff.jobs.allCategories': 'Toutes les catégories',
  'staff.jobs.tableTitle': 'Titre',
  'staff.jobs.tableCategory': 'Catégorie',
  'staff.jobs.tableStatus': 'Statut',
  'staff.jobs.tablePublished': 'Publié le',
  'staff.jobs.tableActions': 'Actions',
  'staff.jobs.statusOpen': 'Ouvert',
  'staff.jobs.statusClosed': 'Fermé',
  'staff.jobs.statusUrgent': 'Urgent',
  'staff.jobs.open': 'Ouvrir',
  'staff.jobs.close': 'Fermer',
  'staff.jobs.edit': 'Modifier',
  'staff.jobs.delete': 'Supprimer',
  'staff.jobs.confirmDelete': 'Supprimer cette offre ?',
  'staff.jobs.noResults': 'Aucune offre trouvée',
  'staff.jobs.form.createTitle': 'Publier une nouvelle offre',
  'staff.jobs.form.editTitle': 'Modifier l\\'offre',
  'staff.jobs.form.basicInfo': 'Informations de base',
  'staff.jobs.form.contractDetails': 'Détails du contrat',
  'staff.jobs.form.jobDescription': 'Description du poste',
  'staff.jobs.form.jobTitle': 'Titre du poste',
  'staff.jobs.form.jobTitlePlaceholder': 'Ex: Agent de vaccination terrain',
  'staff.jobs.form.category': 'Catégorie',
  'staff.jobs.form.selectCategory': 'Sélectionner une catégorie',
  'staff.jobs.form.categoryField': 'Terrain',
  'staff.jobs.form.categoryCoordination': 'Coordination',
  'staff.jobs.form.categoryLogistics': 'Logistique',
  'staff.jobs.form.categoryPublicHealth': 'Santé publique',
  'staff.jobs.form.region': 'Région',
  'staff.jobs.form.selectRegion': 'Sélectionner une région',
  'staff.jobs.form.regionAfrica': 'Afrique',
  'staff.jobs.form.regionAsia': 'Asie',
  'staff.jobs.form.regionMiddleEast': 'Moyen-Orient',
  'staff.jobs.form.regionAmerica': 'Amériques',
  'staff.jobs.form.regionEurope': 'Europe',
  'staff.jobs.form.location': 'Lieu',
  'staff.jobs.form.locationPlaceholder': 'Ex: Kinshasa, RDC',
  'staff.jobs.form.contractType': 'Type de contrat',
  'staff.jobs.form.selectContractType': 'Sélectionner',
  'staff.jobs.form.typeCDD': 'CDD',
  'staff.jobs.form.typeCDI': 'CDI',
  'staff.jobs.form.duration': 'Durée',
  'staff.jobs.form.durationPlaceholder': 'Ex: 12 mois',
  'staff.jobs.form.deadline': 'Date limite',
  'staff.jobs.form.salaryMin': 'Salaire min (USD)',
  'staff.jobs.form.salaryMax': 'Salaire max (USD)',
  'staff.jobs.form.experience': 'Expérience requise',
  'staff.jobs.form.experiencePlaceholder': 'Ex: 2 ans minimum',
  'staff.jobs.form.description': 'Description générale',
  'staff.jobs.form.descriptionPlaceholder': 'Décrivez le poste et sa mission...',
  'staff.jobs.form.responsibilities': 'Responsabilités',
  'staff.jobs.form.responsibilitiesPlaceholder': 'Listez les responsabilités principales...',
  'staff.jobs.form.profile': 'Profil recherché',
  'staff.jobs.form.profilePlaceholder': 'Compétences et qualifications requises...',
  'staff.jobs.form.benefits': 'Avantages',
  'staff.jobs.form.benefitsPlaceholder': 'Avantages et bénéfices offerts...',
  'staff.jobs.form.publishJob': 'Publier l\\'offre',
  'staff.jobs.form.updateJob': 'Mettre à jour',\`;

// Insère avant la dernière ligne '};'
content = content.replace(/(};\\s*$)/, keys + '\n' + '$1');
fs.writeFileSync(path, content, 'utf8');
console.log('✅ Traductions OK');
"

echo "🔧 Fix 2 — JobForm.tsx (soumission + champs corrects)..."

cat > "$SRC/pages/staff/jobs/components/JobForm.tsx" << 'EOF'
import { useState } from 'react';
import type { JobPost } from '../../../../store/jobsStore';

interface Props {
  initialData?: Partial<JobPost>;
  onSubmit: (data: Omit<JobPost, 'id' | 'publishedDate'>) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

export default function JobForm({ initialData, onSubmit, onCancel, isEdit = false }: Props) {
  const [form, setForm] = useState({
    title:           initialData?.title           || '',
    category:        initialData?.category        || '',
    region:          initialData?.region          || '',
    location:        initialData?.location        || '',
    type:            initialData?.type            || 'CDD 12 mois',
    salaryMin:       (initialData as any)?.salaryMin || '',
    salaryMax:       (initialData as any)?.salaryMax || '',
    experience:      initialData?.experience      || '',
    level:           (initialData as any)?.level  || '',
    description:     initialData?.description     || '',
    responsibilities:(initialData as any)?.responsibilities || '',
    profile:         (initialData as any)?.profile || '',
    benefits:        (initialData as any)?.benefits || '',
    deadline:        initialData?.deadline        || '',
    status:          initialData?.status          || 'open',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    setErrors(p => { const n = { ...p }; delete n[name]; return n; });
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim())        e.title        = 'Titre requis';
    if (!form.category)            e.category     = 'Catégorie requise';
    if (!form.region)              e.region       = 'Région requise';
    if (!form.location.trim())     e.location     = 'Lieu requis';
    if (!form.type)                e.type         = 'Type de contrat requis';
    if (!form.description.trim())  e.description  = 'Description requise';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        status: form.status as 'open' | 'closed' | 'urgent',
        type: form.type as any,
        category: form.category as any,
        region: form.region as any,
        is_urgent: form.status === 'urgent',
        is_active: form.status !== 'closed',
        salary_range: form.salaryMin && form.salaryMax
          ? `${form.salaryMin}–${form.salaryMax} USD/mois` : null,
      } as any);
    } finally {
      setSubmitting(false);
    }
  };

  const inp = (hasErr: boolean) =>
    `w-full px-4 py-2.5 border rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent ${
      hasErr ? 'border-red-400 bg-red-50' : 'border-gray-200'
    }`;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl w-full max-w-4xl my-8 shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between p-6 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-t-xl">
          <div>
            <h2 className="text-xl font-bold text-white">
              {isEdit ? 'Modifier l\'offre' : 'Publier une nouvelle offre'}
            </h2>
            <p className="text-teal-100 text-sm mt-1">Remplissez les champs pour publier l'offre</p>
          </div>
          <button onClick={onCancel} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white cursor-pointer">
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">

          {/* Section 1 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-700 text-xs font-bold">1</span>
              </div>
              <h3 className="font-semibold text-gray-900">Informations de base</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Titre du poste <span className="text-red-500">*</span></label>
                <input name="title" value={form.title} onChange={set} placeholder="Ex: Agent de vaccination terrain"
                  className={inp(!!errors.title)} />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Catégorie <span className="text-red-500">*</span></label>
                <select name="category" value={form.category} onChange={set} className={inp(!!errors.category)}>
                  <option value="">Sélectionner</option>
                  <option value="Terrain">Terrain</option>
                  <option value="Coordination">Coordination</option>
                  <option value="Logistique">Logistique</option>
                  <option value="Santé publique">Santé publique</option>
                </select>
                {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Région <span className="text-red-500">*</span></label>
                <select name="region" value={form.region} onChange={set} className={inp(!!errors.region)}>
                  <option value="">Sélectionner</option>
                  <option value="Afrique">Afrique</option>
                  <option value="Asie">Asie</option>
                  <option value="Moyen-Orient">Moyen-Orient</option>
                  <option value="Amériques">Amériques</option>
                  <option value="Europe">Europe</option>
                </select>
                {errors.region && <p className="text-red-500 text-xs mt-1">{errors.region}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Lieu <span className="text-red-500">*</span></label>
                <input name="location" value={form.location} onChange={set} placeholder="Ex: Kinshasa, RDC"
                  className={inp(!!errors.location)} />
                {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Statut</label>
                <select name="status" value={form.status} onChange={set} className={inp(false)}>
                  <option value="open">Ouvert</option>
                  <option value="urgent">Urgent</option>
                  <option value="closed">Fermé</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-700 text-xs font-bold">2</span>
              </div>
              <h3 className="font-semibold text-gray-900">Détails du contrat</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Type de contrat <span className="text-red-500">*</span></label>
                <select name="type" value={form.type} onChange={set} className={inp(!!errors.type)}>
                  <option value="CDI">CDI</option>
                  <option value="CDD 12 mois">CDD 12 mois</option>
                  <option value="CDD 18 mois">CDD 18 mois</option>
                  <option value="CDD 24 mois">CDD 24 mois</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Date limite</label>
                <input type="date" name="deadline" value={form.deadline} onChange={set} className={inp(false)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Expérience requise</label>
                <input name="experience" value={form.experience} onChange={set} placeholder="Ex: 2 ans minimum" className={inp(false)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Salaire min (USD)</label>
                <input type="number" name="salaryMin" value={form.salaryMin} onChange={set} placeholder="3500" className={inp(false)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Salaire max (USD)</label>
                <input type="number" name="salaryMax" value={form.salaryMax} onChange={set} placeholder="4200" className={inp(false)} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Niveau requis</label>
                <select name="level" value={form.level} onChange={set} className={inp(false)}>
                  <option value="">Sélectionner</option>
                  <option value="Junior">Junior (0-2 ans)</option>
                  <option value="Intermédiaire">Intermédiaire (2-5 ans)</option>
                  <option value="Senior">Senior (5-10 ans)</option>
                  <option value="Expert">Expert (10+ ans)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3 */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-700 text-xs font-bold">3</span>
              </div>
              <h3 className="font-semibold text-gray-900">Description du poste</h3>
            </div>
            <div className="space-y-4">
              {[
                { name: 'description',      label: 'Description générale',  placeholder: 'Décrivez le poste et sa mission...', required: true },
                { name: 'responsibilities', label: 'Responsabilités',       placeholder: 'Listez les responsabilités principales...' },
                { name: 'profile',          label: 'Profil recherché',      placeholder: 'Compétences et qualifications requises...' },
                { name: 'benefits',         label: 'Avantages',             placeholder: 'Avantages et bénéfices offerts...' },
              ].map(f => (
                <div key={f.name}>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    {f.label} {f.required && <span className="text-red-500">*</span>}
                  </label>
                  <textarea name={f.name} value={(form as any)[f.name]} onChange={set} rows={3}
                    placeholder={f.placeholder}
                    className={`${inp(!!errors[f.name])} resize-none`} />
                  {errors[f.name] && <p className="text-red-500 text-xs mt-1">{errors[f.name]}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button type="button" onClick={onCancel}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium cursor-pointer">
              Annuler
            </button>
            <button type="submit" disabled={submitting}
              className="flex items-center gap-2 px-6 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 text-sm font-semibold cursor-pointer disabled:opacity-60">
              <i className={`ri-${submitting ? 'loader-4-line animate-spin' : isEdit ? 'save-line' : 'send-plane-line'}`}></i>
              {submitting ? 'Publication...' : isEdit ? 'Mettre à jour' : 'Publier l\'offre'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
EOF

echo ""
echo "✅ Tout est corrigé ! Rafraîchis http://localhost:3000/staff/jobs"
