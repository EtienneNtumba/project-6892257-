
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { JobPost } from '../../../../store/jobsStore';

interface JobFormProps {
  initialData?: Partial<JobPost>;
  onSubmit: (data: Omit<JobPost, 'id' | 'publishedDate'>) => void;
  onCancel: () => void;
  isEdit?: boolean;
}

export default function JobForm({ initialData, onSubmit, onCancel, isEdit = false }: JobFormProps) {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    category: initialData?.category || '',
    region: initialData?.region || '',
    location: initialData?.location || '',
    type: initialData?.type || '',
    duration: initialData?.duration || '',
    salaryMin: initialData?.salaryMin || '',
    salaryMax: initialData?.salaryMax || '',
    experience: initialData?.experience || '',
    level: initialData?.level || '',
    description: initialData?.description || '',
    responsibilities: initialData?.responsibilities || '',
    profile: initialData?.profile || '',
    benefits: initialData?.benefits || '',
    deadline: initialData?.deadline || '',
    status: (initialData?.status || 'open') as 'open' | 'closed' | 'urgent',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClass = "w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl w-full max-w-4xl my-8 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-teal-600 to-emerald-600 rounded-t-xl">
          <div>
            <h2 className="text-xl font-bold text-white">
              {isEdit ? t('staff.jobs.form.editTitle') : t('staff.jobs.form.createTitle')}
            </h2>
            <p className="text-teal-100 text-sm mt-1">Remplissez tous les champs pour publier l&apos;offre</p>
          </div>
          <button onClick={onCancel} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors cursor-pointer">
            <i className="ri-close-line text-lg"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">

          {/* Section 1 : Informations de base */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-700 text-xs font-bold">1</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900">{t('staff.jobs.form.basicInfo')}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={labelClass}>{t('staff.jobs.form.jobTitle')} <span className="text-red-500">*</span></label>
                <input type="text" name="title" value={formData.title} onChange={handleChange} required
                  className={inputClass} placeholder={t('staff.jobs.form.jobTitlePlaceholder')} />
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.category')} <span className="text-red-500">*</span></label>
                <select name="category" value={formData.category} onChange={handleChange} required className={inputClass}>
                  <option value="">{t('staff.jobs.form.selectCategory')}</option>
                  <option value="Terrain">{t('staff.jobs.form.categoryField')}</option>
                  <option value="Coordination">{t('staff.jobs.form.categoryCoordination')}</option>
                  <option value="Logistique">{t('staff.jobs.form.categoryLogistics')}</option>
                  <option value="Santé publique">{t('staff.jobs.form.categoryPublicHealth')}</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.region')} <span className="text-red-500">*</span></label>
                <select name="region" value={formData.region} onChange={handleChange} required className={inputClass}>
                  <option value="">{t('staff.jobs.form.selectRegion')}</option>
                  <option value="Afrique">{t('staff.jobs.form.regionAfrica')}</option>
                  <option value="Asie">{t('staff.jobs.form.regionAsia')}</option>
                  <option value="Moyen-Orient">{t('staff.jobs.form.regionMiddleEast')}</option>
                  <option value="Amérique">{t('staff.jobs.form.regionAmerica')}</option>
                  <option value="Europe">{t('staff.jobs.form.regionEurope')}</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.location')} <span className="text-red-500">*</span></label>
                <div className="relative">
                  <i className="ri-map-pin-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                  <input type="text" name="location" value={formData.location} onChange={handleChange} required
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white"
                    placeholder={t('staff.jobs.form.locationPlaceholder')} />
                </div>
              </div>

              <div>
                <label className={labelClass}>Statut de l&apos;offre <span className="text-red-500">*</span></label>
                <select name="status" value={formData.status} onChange={handleChange} required className={inputClass}>
                  <option value="open">Ouvert</option>
                  <option value="urgent">Urgent</option>
                  <option value="closed">Fermé</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2 : Détails du contrat */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-700 text-xs font-bold">2</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900">{t('staff.jobs.form.contractDetails')}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className={labelClass}>{t('staff.jobs.form.contractType')} <span className="text-red-500">*</span></label>
                <select name="type" value={formData.type} onChange={handleChange} required className={inputClass}>
                  <option value="">{t('staff.jobs.form.selectContractType')}</option>
                  <option value="CDD">{t('staff.jobs.form.typeCDD')}</option>
                  <option value="CDI">{t('staff.jobs.form.typeCDI')}</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.duration')}</label>
                <div className="relative">
                  <i className="ri-time-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                  <input type="text" name="duration" value={formData.duration} onChange={handleChange}
                    className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white"
                    placeholder={t('staff.jobs.form.durationPlaceholder')} />
                </div>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.deadline')} <span className="text-red-500">*</span></label>
                <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required className={inputClass} />
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.salaryMin')} <span className="text-red-500">*</span></label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">€</span>
                  <input type="number" name="salaryMin" value={formData.salaryMin} onChange={handleChange} required
                    className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white"
                    placeholder="3500" />
                </div>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.salaryMax')} <span className="text-red-500">*</span></label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-medium">€</span>
                  <input type="number" name="salaryMax" value={formData.salaryMax} onChange={handleChange} required
                    className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-white"
                    placeholder="4200" />
                </div>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.experience')} <span className="text-red-500">*</span></label>
                <input type="text" name="experience" value={formData.experience} onChange={handleChange} required
                  className={inputClass} placeholder={t('staff.jobs.form.experiencePlaceholder')} />
              </div>

              <div>
                <label className={labelClass}>Niveau requis <span className="text-red-500">*</span></label>
                <select name="level" value={formData.level} onChange={handleChange} required className={inputClass}>
                  <option value="">Sélectionnez un niveau</option>
                  <option value="Junior">Junior (0-2 ans)</option>
                  <option value="Intermédiaire">Intermédiaire (2-5 ans)</option>
                  <option value="Senior">Senior (5-10 ans)</option>
                  <option value="Expert">Expert (10+ ans)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3 : Description du poste */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-teal-100 rounded-full flex items-center justify-center">
                <span className="text-teal-700 text-xs font-bold">3</span>
              </div>
              <h3 className="text-base font-semibold text-gray-900">{t('staff.jobs.form.jobDescription')}</h3>
            </div>
            <div className="space-y-4">
              <div>
                <label className={labelClass}>{t('staff.jobs.form.description')} <span className="text-red-500">*</span></label>
                <textarea name="description" value={formData.description} onChange={handleChange} required rows={3}
                  maxLength={500}
                  className={inputClass} placeholder={t('staff.jobs.form.descriptionPlaceholder')} />
                <p className="text-xs text-gray-400 mt-1 text-right">{formData.description.length}/500</p>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.responsibilities')} <span className="text-red-500">*</span></label>
                <textarea name="responsibilities" value={formData.responsibilities} onChange={handleChange} required rows={4}
                  maxLength={500}
                  className={inputClass} placeholder={t('staff.jobs.form.responsibilitiesPlaceholder')} />
                <p className="text-xs text-gray-400 mt-1 text-right">{formData.responsibilities.length}/500</p>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.profile')} <span className="text-red-500">*</span></label>
                <textarea name="profile" value={formData.profile} onChange={handleChange} required rows={3}
                  maxLength={500}
                  className={inputClass} placeholder={t('staff.jobs.form.profilePlaceholder')} />
                <p className="text-xs text-gray-400 mt-1 text-right">{formData.profile.length}/500</p>
              </div>

              <div>
                <label className={labelClass}>{t('staff.jobs.form.benefits')} <span className="text-red-500">*</span></label>
                <textarea name="benefits" value={formData.benefits} onChange={handleChange} required rows={3}
                  maxLength={500}
                  className={inputClass} placeholder={t('staff.jobs.form.benefitsPlaceholder')} />
                <p className="text-xs text-gray-400 mt-1 text-right">{formData.benefits.length}/500</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
            <button type="button" onClick={onCancel}
              className="px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium whitespace-nowrap cursor-pointer">
              {t('common.cancel')}
            </button>
            <button type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-sm font-medium whitespace-nowrap cursor-pointer">
              <i className={`ri-${isEdit ? 'save' : 'send-plane'}-line`}></i>
              {isEdit ? t('staff.jobs.form.updateJob') : t('staff.jobs.form.publishJob')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
