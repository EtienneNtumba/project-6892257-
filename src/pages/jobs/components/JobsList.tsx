
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useJobs } from '../../../store/jobsStore';

const LEVELS = ['all', 'Junior', 'Intermédiaire', 'Senior', 'Expert'];
const DURATIONS = ['all', '1-3 mois', '3-6 mois', '6-12 mois', '+12 mois'];

export default function JobsList() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { jobs } = useJobs();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Filtres avancés
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedDuration, setSelectedDuration] = useState('all');
  const [salaryMin, setSalaryMin] = useState('');
  const [salaryMax, setSalaryMax] = useState('');

  const categories = ['all', 'Terrain', 'Coordination', 'Logistique', 'Santé publique'];
  const regions = ['all', 'Afrique', 'Asie', 'Moyen-Orient', 'Amérique', 'Europe'];

  const visibleJobs = jobs.filter(j => j.status !== 'closed');

  const matchDuration = (jobDuration: string | undefined) => {
    if (selectedDuration === 'all') return true;
    if (!jobDuration) return false;
    const months = parseInt(jobDuration);
    if (isNaN(months)) return false;
    if (selectedDuration === '1-3 mois') return months >= 1 && months <= 3;
    if (selectedDuration === '3-6 mois') return months > 3 && months <= 6;
    if (selectedDuration === '6-12 mois') return months > 6 && months <= 12;
    if (selectedDuration === '+12 mois') return months > 12;
    return true;
  };

  const filteredJobs = visibleJobs.filter(job => {
    const categoryMatch = selectedCategory === 'all' || job.category === selectedCategory;
    const regionMatch = selectedRegion === 'all' || job.region === selectedRegion;
    const searchMatch = searchTerm === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const levelMatch = selectedLevel === 'all' || job.level === selectedLevel;
    const durationMatch = matchDuration(job.duration);
    const salaryMinMatch = salaryMin === '' || (job.salaryMin !== undefined && Number(job.salaryMin) >= Number(salaryMin));
    const salaryMaxMatch = salaryMax === '' || (job.salaryMax !== undefined && Number(job.salaryMax) <= Number(salaryMax));
    return categoryMatch && regionMatch && searchMatch && levelMatch && durationMatch && salaryMinMatch && salaryMaxMatch;
  });

  const activeAdvancedCount = [
    selectedLevel !== 'all',
    selectedDuration !== 'all',
    salaryMin !== '',
    salaryMax !== '',
  ].filter(Boolean).length;

  const resetAdvanced = () => {
    setSelectedLevel('all');
    setSelectedDuration('all');
    setSalaryMin('');
    setSalaryMax('');
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Terrain': 'bg-emerald-100 text-emerald-700',
      'Coordination': 'bg-amber-100 text-amber-700',
      'Logistique': 'bg-orange-100 text-orange-700',
      'Santé publique': 'bg-teal-100 text-teal-700',
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  return (
    <section className="py-12 -mt-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Barre de recherche + filtres */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-10">
          {/* Recherche */}
          <div className="relative mb-5">
            <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t('jobs.search')}
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent text-sm bg-gray-50"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                {t('jobs.category')}
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {cat === 'all' ? t('jobs.filterAll') : cat}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                {t('common.region')}
              </label>
              <div className="flex flex-wrap gap-2">
                {regions.map(reg => (
                  <button
                    key={reg}
                    onClick={() => setSelectedRegion(reg)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                      selectedRegion === reg
                        ? 'bg-teal-600 text-white shadow-sm'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {reg === 'all' ? t('jobs.filterAll') : reg}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bouton filtres avancés */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <button
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-teal-900 transition-colors cursor-pointer"
            >
              <i className={`ri-equalizer-2-line text-base transition-transform ${showAdvanced ? 'rotate-180' : ''}`}></i>
              Filtres avancés
              {activeAdvancedCount > 0 && (
                <span className="inline-flex items-center justify-center w-5 h-5 bg-teal-600 text-white text-xs rounded-full font-bold">
                  {activeAdvancedCount}
                </span>
              )}
            </button>
            {activeAdvancedCount > 0 && (
              <button
                onClick={resetAdvanced}
                className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
              >
                <i className="ri-close-circle-line"></i>
                Réinitialiser les filtres avancés
              </button>
            )}
          </div>

          {/* Panneau filtres avancés */}
          {showAdvanced && (
            <div className="mt-5 pt-5 border-t border-dashed border-gray-200 grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">

              {/* Niveau requis */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  <i className="ri-bar-chart-2-line mr-1 text-teal-500"></i>
                  Niveau requis
                </label>
                <div className="flex flex-wrap gap-2">
                  {LEVELS.map(lvl => (
                    <button
                      key={lvl}
                      onClick={() => setSelectedLevel(lvl)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                        selectedLevel === lvl
                          ? 'bg-teal-600 text-white shadow-sm'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {lvl === 'all' ? 'Tous' : lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Durée */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  <i className="ri-calendar-line mr-1 text-teal-500"></i>
                  Durée de la mission
                </label>
                <div className="flex flex-wrap gap-2">
                  {DURATIONS.map(dur => (
                    <button
                      key={dur}
                      onClick={() => setSelectedDuration(dur)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap cursor-pointer ${
                        selectedDuration === dur
                          ? 'bg-teal-600 text-white shadow-sm'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {dur === 'all' ? 'Toutes' : dur}
                    </button>
                  ))}
                </div>
              </div>

              {/* Fourchette de salaire */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  <i className="ri-money-euro-circle-line mr-1 text-teal-500"></i>
                  Fourchette salariale (€/mois)
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-semibold">Min</span>
                    <input
                      type="number"
                      value={salaryMin}
                      onChange={(e) => setSalaryMin(e.target.value)}
                      placeholder="0"
                      min={0}
                      className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-gray-50"
                    />
                  </div>
                  <span className="text-gray-300 font-bold">—</span>
                  <div className="relative flex-1">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-semibold">Max</span>
                    <input
                      type="number"
                      value={salaryMax}
                      onChange={(e) => setSalaryMax(e.target.value)}
                      placeholder="∞"
                      min={0}
                      className="w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-gray-50"
                    />
                  </div>
                </div>
                {(salaryMin || salaryMax) && (
                  <p className="text-xs text-teal-600 mt-1.5 font-medium">
                    {salaryMin ? `${Number(salaryMin).toLocaleString()}€` : '0€'} — {salaryMax ? `${Number(salaryMax).toLocaleString()}€` : 'illimité'}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Compteur */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            <strong className="text-gray-900 text-base">{filteredJobs.length}</strong>{' '}
            {t('jobs.available')}
          </p>
          {filteredJobs.some(j => j.status === 'urgent') && (
            <span className="flex items-center gap-1.5 text-xs text-red-600 font-medium">
              <i className="ri-alarm-warning-fill"></i>
              {filteredJobs.filter(j => j.status === 'urgent').length} offre(s) urgente(s)
            </span>
          )}
        </div>

        {/* Grille des offres */}
        {filteredJobs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
            <i className="ri-inbox-line text-6xl text-gray-200 mb-4"></i>
            <p className="text-gray-400 text-lg font-medium">{t('jobs.noResults')}</p>
            <p className="text-gray-300 text-sm mt-1">Essayez de modifier vos filtres</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredJobs.map(job => (
              <div
                key={job.id}
                onClick={() => navigate(`/jobs/${job.id}`)}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-gray-900 mb-1 group-hover:text-teal-600 transition-colors line-clamp-1">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <i className="ri-map-pin-line text-teal-500"></i>
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <i className="ri-time-line text-teal-500"></i>
                        {job.type}{job.duration ? ` · ${job.duration}` : ''}
                      </span>
                    </div>
                  </div>
                  <span className={`ml-3 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap flex-shrink-0 ${
                    job.status === 'urgent'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-teal-100 text-teal-700'
                  }`}>
                    {job.status === 'urgent' ? t('jobs.urgent') : t('jobs.status.open')}
                  </span>
                </div>

                <p className="text-xs text-gray-500 mb-4 leading-relaxed line-clamp-2">
                  {job.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${getCategoryColor(job.category)}`}>
                    {job.category}
                  </span>
                  {job.level && (
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">
                      {job.level}
                    </span>
                  )}
                  {job.experience && (
                    <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-medium">
                      <i className="ri-user-star-line mr-1"></i>{job.experience}
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <div className="text-xs text-gray-400">{t('jobs.salary')}</div>
                    <div className="text-sm font-bold text-gray-900">
                      {job.salaryMin && job.salaryMax
                        ? `${Number(job.salaryMin).toLocaleString()}€ - ${Number(job.salaryMax).toLocaleString()}€/mois`
                        : '—'}
                    </div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); navigate(`/jobs/${job.id}`); }}
                    className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors text-xs font-semibold whitespace-nowrap cursor-pointer"
                  >
                    {t('jobs.viewDetails')}
                    <i className="ri-arrow-right-line"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
