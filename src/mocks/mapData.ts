export const mapRegions = [
  {
    id: 'west-africa',
    name: 'Afrique de l\'Ouest',
    countries: ['Nigeria', 'Niger', 'Mali', 'Burkina Faso', 'Guinée'],
    agents: 145,
    missions: 234,
    childrenVaccinated: 456000,
    coverageRate: 92.3,
    status: 'good',
    color: '#10b981',
    coordinates: { x: 45, y: 48 }
  },
  {
    id: 'central-africa',
    name: 'Afrique Centrale',
    countries: ['RDC', 'Cameroun', 'Tchad', 'RCA'],
    agents: 98,
    missions: 187,
    childrenVaccinated: 312000,
    coverageRate: 87.5,
    status: 'medium',
    color: '#f59e0b',
    coordinates: { x: 52, y: 52 }
  },
  {
    id: 'east-africa',
    name: 'Afrique de l\'Est',
    countries: ['Éthiopie', 'Somalie', 'Kenya', 'Soudan du Sud'],
    agents: 112,
    missions: 198,
    childrenVaccinated: 389000,
    coverageRate: 89.8,
    status: 'medium',
    color: '#f59e0b',
    coordinates: { x: 60, y: 50 }
  },
  {
    id: 'southern-africa',
    name: 'Afrique Australe',
    countries: ['Angola', 'Mozambique', 'Zimbabwe'],
    agents: 67,
    missions: 142,
    childrenVaccinated: 198000,
    coverageRate: 94.2,
    status: 'good',
    color: '#10b981',
    coordinates: { x: 55, y: 68 }
  },
  {
    id: 'north-africa',
    name: 'Afrique du Nord',
    countries: ['Égypte', 'Soudan'],
    agents: 54,
    missions: 98,
    childrenVaccinated: 167000,
    coverageRate: 96.1,
    status: 'good',
    color: '#10b981',
    coordinates: { x: 55, y: 38 }
  },
  {
    id: 'asia',
    name: 'Asie du Sud',
    countries: ['Pakistan', 'Afghanistan'],
    agents: 189,
    missions: 312,
    childrenVaccinated: 678000,
    coverageRate: 84.3,
    status: 'medium',
    color: '#f59e0b',
    coordinates: { x: 75, y: 42 }
  },
  {
    id: 'middle-east',
    name: 'Moyen-Orient',
    countries: ['Yémen', 'Syrie', 'Irak'],
    agents: 76,
    missions: 134,
    childrenVaccinated: 234000,
    coverageRate: 78.9,
    status: 'low',
    color: '#ef4444',
    coordinates: { x: 65, y: 42 }
  }
];

export const regionalComparison = [
  {
    region: 'Afrique de l\'Ouest',
    q1: 89.2,
    q2: 90.5,
    q3: 91.8,
    q4: 92.3,
    trend: 'up'
  },
  {
    region: 'Afrique Centrale',
    q1: 85.1,
    q2: 86.3,
    q3: 87.0,
    q4: 87.5,
    trend: 'up'
  },
  {
    region: 'Afrique de l\'Est',
    q1: 88.4,
    q2: 89.1,
    q3: 89.5,
    q4: 89.8,
    trend: 'stable'
  },
  {
    region: 'Afrique Australe',
    q1: 93.5,
    q2: 93.8,
    q3: 94.0,
    q4: 94.2,
    trend: 'stable'
  },
  {
    region: 'Afrique du Nord',
    q1: 95.2,
    q2: 95.6,
    q3: 95.9,
    q4: 96.1,
    trend: 'up'
  },
  {
    region: 'Asie du Sud',
    q1: 82.1,
    q2: 83.4,
    q3: 83.9,
    q4: 84.3,
    trend: 'up'
  },
  {
    region: 'Moyen-Orient',
    q1: 81.2,
    q2: 80.5,
    q3: 79.8,
    q4: 78.9,
    trend: 'down'
  }
];