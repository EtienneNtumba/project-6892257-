export const kpiStats = {
  missionsCompleted: 847,
  childrenVaccinated: 1245680,
  coverageRate: 94.7,
  fieldHours: 12450
};

export const monthlyVaccinations = [
  { month: 'Jan', vaccinations: 98500, target: 95000 },
  { month: 'Fév', vaccinations: 102300, target: 100000 },
  { month: 'Mar', vaccinations: 115600, target: 110000 },
  { month: 'Avr', vaccinations: 108900, target: 105000 },
  { month: 'Mai', vaccinations: 121400, target: 115000 },
  { month: 'Jun', vaccinations: 118700, target: 115000 },
  { month: 'Jul', vaccinations: 125300, target: 120000 },
  { month: 'Aoû', vaccinations: 119800, target: 118000 },
  { month: 'Sep', vaccinations: 127500, target: 122000 },
  { month: 'Oct', vaccinations: 132400, target: 125000 },
  { month: 'Nov', vaccinations: 128900, target: 126000 },
  { month: 'Déc', vaccinations: 146380, target: 130000 }
];

export const regionalDistribution = [
  { region: 'Afrique de l\'Ouest', value: 385420, percentage: 30.9 },
  { region: 'Afrique Centrale', value: 298560, percentage: 24.0 },
  { region: 'Afrique de l\'Est', value: 273840, percentage: 22.0 },
  { region: 'Afrique Australe', value: 186930, percentage: 15.0 },
  { region: 'Afrique du Nord', value: 100930, percentage: 8.1 }
];

export const coverageProgression = [
  { month: 'Jan', coverage: 87.2 },
  { month: 'Fév', coverage: 88.5 },
  { month: 'Mar', coverage: 89.8 },
  { month: 'Avr', coverage: 90.3 },
  { month: 'Mai', coverage: 91.2 },
  { month: 'Jun', coverage: 91.8 },
  { month: 'Jul', coverage: 92.5 },
  { month: 'Aoû', coverage: 92.9 },
  { month: 'Sep', coverage: 93.4 },
  { month: 'Oct', coverage: 93.9 },
  { month: 'Nov', coverage: 94.3 },
  { month: 'Déc', coverage: 94.7 }
];

export const missionReports = [
  {
    id: 'RPT-2024-156',
    date: '2024-12-15',
    title: 'Campagne de vaccination - District de Kinshasa',
    region: 'Afrique Centrale',
    status: 'approuvé',
    children: 12450,
    coverage: 96.3
  },
  {
    id: 'RPT-2024-155',
    date: '2024-12-10',
    title: 'Mission de sensibilisation - Province du Nord-Kivu',
    region: 'Afrique Centrale',
    status: 'approuvé',
    children: 8920,
    coverage: 93.7
  },
  {
    id: 'RPT-2024-154',
    date: '2024-12-08',
    title: 'Vaccination de masse - Région de Dakar',
    region: 'Afrique de l\'Ouest',
    status: 'en révision',
    children: 15680,
    coverage: 97.2
  },
  {
    id: 'RPT-2024-153',
    date: '2024-12-05',
    title: 'Campagne rurale - Zone de Mopti',
    region: 'Afrique de l\'Ouest',
    status: 'approuvé',
    children: 6340,
    coverage: 89.5
  },
  {
    id: 'RPT-2024-152',
    date: '2024-12-01',
    title: 'Mission d\'urgence - District de Bujumbura',
    region: 'Afrique de l\'Est',
    status: 'approuvé',
    children: 9870,
    coverage: 94.8
  },
  {
    id: 'RPT-2024-151',
    date: '2024-11-28',
    title: 'Vaccination communautaire - Province de Luanda',
    region: 'Afrique Australe',
    status: 'soumis',
    children: 11230,
    coverage: 92.1
  },
  {
    id: 'RPT-2024-150',
    date: '2024-11-25',
    title: 'Campagne de rattrapage - Région de Nairobi',
    region: 'Afrique de l\'Est',
    status: 'approuvé',
    children: 13560,
    coverage: 95.4
  },
  {
    id: 'RPT-2024-149',
    date: '2024-11-20',
    title: 'Mission de terrain - Zone de Bamako',
    region: 'Afrique de l\'Ouest',
    status: 'approuvé',
    children: 7890,
    coverage: 91.3
  },
  {
    id: 'RPT-2024-148',
    date: '2024-11-18',
    title: 'Vaccination scolaire - District de Yaoundé',
    region: 'Afrique Centrale',
    status: 'en révision',
    children: 10450,
    coverage: 98.1
  },
  {
    id: 'RPT-2024-147',
    date: '2024-11-15',
    title: 'Campagne mobile - Province du Kasaï',
    region: 'Afrique Centrale',
    status: 'approuvé',
    children: 5670,
    coverage: 87.9
  },
  {
    id: 'RPT-2024-146',
    date: '2024-11-12',
    title: 'Mission de supervision - Région de Tunis',
    region: 'Afrique du Nord',
    status: 'approuvé',
    children: 8340,
    coverage: 96.7
  },
  {
    id: 'RPT-2024-145',
    date: '2024-11-08',
    title: 'Vaccination de masse - Zone de Maputo',
    region: 'Afrique Australe',
    status: 'approuvé',
    children: 14230,
    coverage: 93.2
  }
];

export const performanceByZone = [
  {
    zone: 'Zone A - Kinshasa',
    missions: 45,
    vaccinated: 156780,
    coverage: 96.8,
    trend: 'up'
  },
  {
    zone: 'Zone B - Dakar',
    missions: 38,
    vaccinated: 142350,
    coverage: 95.3,
    trend: 'up'
  },
  {
    zone: 'Zone C - Nairobi',
    missions: 42,
    vaccinated: 138920,
    coverage: 94.1,
    trend: 'stable'
  },
  {
    zone: 'Zone D - Luanda',
    missions: 35,
    vaccinated: 125640,
    coverage: 92.7,
    trend: 'up'
  },
  {
    zone: 'Zone E - Bamako',
    missions: 31,
    vaccinated: 118450,
    coverage: 91.5,
    trend: 'down'
  },
  {
    zone: 'Zone F - Yaoundé',
    missions: 29,
    vaccinated: 109870,
    coverage: 93.9,
    trend: 'up'
  }
];

export const periodComparison = {
  currentPeriod: {
    label: 'Oct - Déc 2024',
    vaccinations: 407680,
    missions: 156,
    coverage: 94.7
  },
  previousPeriod: {
    label: 'Jul - Sep 2024',
    vaccinations: 372600,
    missions: 142,
    coverage: 93.4
  },
  growth: {
    vaccinations: 9.4,
    missions: 9.9,
    coverage: 1.4
  }
};