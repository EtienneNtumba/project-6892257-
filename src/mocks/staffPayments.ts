export const agentsPayments = [
  {
    id: 'AGT001',
    name: 'Amadou Diallo',
    position: 'Agent de Terrain Senior',
    region: 'Afrique de l\'Ouest',
    totalPaid: 45600,
    pendingAmount: 3800,
    lastPaymentDate: '2024-01-15',
    status: 'active',
    paymentHistory: [
      { date: '2024-01-15', amount: 3800, period: 'Janvier 2024', status: 'paid', reference: 'PAY-2024-001' },
      { date: '2023-12-15', amount: 3800, period: 'Décembre 2023', status: 'paid', reference: 'PAY-2023-012' },
      { date: '2023-11-15', amount: 3800, period: 'Novembre 2023', status: 'paid', reference: 'PAY-2023-011' },
      { date: '2023-10-15', amount: 3800, period: 'Octobre 2023', status: 'paid', reference: 'PAY-2023-010' }
    ]
  },
  {
    id: 'AGT002',
    name: 'Fatima Ndiaye',
    position: 'Coordinatrice Régionale',
    region: 'Afrique Centrale',
    totalPaid: 52800,
    pendingAmount: 4400,
    lastPaymentDate: '2024-01-15',
    status: 'active',
    paymentHistory: [
      { date: '2024-01-15', amount: 4400, period: 'Janvier 2024', status: 'paid', reference: 'PAY-2024-002' },
      { date: '2023-12-15', amount: 4400, period: 'Décembre 2023', status: 'paid', reference: 'PAY-2023-013' },
      { date: '2023-11-15', amount: 4400, period: 'Novembre 2023', status: 'paid', reference: 'PAY-2023-014' }
    ]
  },
  {
    id: 'AGT003',
    name: 'Kwame Mensah',
    position: 'Agent de Terrain',
    region: 'Afrique de l\'Ouest',
    totalPaid: 34200,
    pendingAmount: 3200,
    lastPaymentDate: '2024-01-15',
    status: 'active',
    paymentHistory: [
      { date: '2024-01-15', amount: 3200, period: 'Janvier 2024', status: 'paid', reference: 'PAY-2024-003' },
      { date: '2023-12-15', amount: 3200, period: 'Décembre 2023', status: 'paid', reference: 'PAY-2023-015' },
      { date: '2023-11-15', amount: 3200, period: 'Novembre 2023', status: 'paid', reference: 'PAY-2023-016' }
    ]
  },
  {
    id: 'AGT004',
    name: 'Aisha Mohammed',
    position: 'Superviseure de Vaccination',
    region: 'Afrique de l\'Est',
    totalPaid: 41500,
    pendingAmount: 0,
    lastPaymentDate: '2024-01-15',
    status: 'active',
    paymentHistory: [
      { date: '2024-01-15', amount: 3800, period: 'Janvier 2024', status: 'processing', reference: 'PAY-2024-004' },
      { date: '2023-12-15', amount: 3800, period: 'Décembre 2023', status: 'paid', reference: 'PAY-2023-017' },
      { date: '2023-11-15', amount: 3800, period: 'Novembre 2023', status: 'paid', reference: 'PAY-2023-018' }
    ]
  },
  {
    id: 'AGT005',
    name: 'Jean-Baptiste Koffi',
    position: 'Logisticien',
    region: 'Afrique Centrale',
    totalPaid: 38900,
    pendingAmount: 3500,
    lastPaymentDate: '2024-01-15',
    status: 'active',
    paymentHistory: [
      { date: '2024-01-15', amount: 3500, period: 'Janvier 2024', status: 'paid', reference: 'PAY-2024-005' },
      { date: '2023-12-15', amount: 3500, period: 'Décembre 2023', status: 'paid', reference: 'PAY-2023-019' }
    ]
  },
  {
    id: 'AGT006',
    name: 'Mariam Traoré',
    position: 'Agent de Terrain',
    region: 'Afrique de l\'Ouest',
    totalPaid: 28800,
    pendingAmount: 3200,
    lastPaymentDate: '2024-01-15',
    status: 'active',
    paymentHistory: [
      { date: '2024-01-15', amount: 3200, period: 'Janvier 2024', status: 'pending', reference: 'PAY-2024-006' },
      { date: '2023-12-15', amount: 3200, period: 'Décembre 2023', status: 'paid', reference: 'PAY-2023-020' }
    ]
  },
  {
    id: 'AGT007',
    name: 'Omar Hassan',
    position: 'Coordinateur de Zone',
    region: 'Afrique du Nord',
    totalPaid: 48200,
    pendingAmount: 4200,
    lastPaymentDate: '2024-01-15',
    status: 'active',
    paymentHistory: [
      { date: '2024-01-15', amount: 4200, period: 'Janvier 2024', status: 'paid', reference: 'PAY-2024-007' },
      { date: '2023-12-15', amount: 4200, period: 'Décembre 2023', status: 'paid', reference: 'PAY-2023-021' }
    ]
  },
  {
    id: 'AGT008',
    name: 'Grace Okonkwo',
    position: 'Agent de Terrain Senior',
    region: 'Afrique de l\'Ouest',
    totalPaid: 42300,
    pendingAmount: 3800,
    lastPaymentDate: '2024-01-15',
    status: 'active',
    paymentHistory: [
      { date: '2024-01-15', amount: 3800, period: 'Janvier 2024', status: 'paid', reference: 'PAY-2024-008' },
      { date: '2023-12-15', amount: 3800, period: 'Décembre 2023', status: 'paid', reference: 'PAY-2023-022' }
    ]
  }
];

export const financialSummary = {
  totalPaid: 332300,
  pendingAmount: 26900,
  budgetRemaining: 145800,
  totalAgents: 8,
  activeAgents: 8,
  averagePayment: 3650
};

export const payslipsData = [
  {
    id: 'PS-2024-001',
    agentId: 'AGT001',
    agentName: 'Amadou Diallo',
    period: 'Janvier 2024',
    grossSalary: 3800,
    deductions: 380,
    netSalary: 3420,
    date: '2024-01-15',
    status: 'generated'
  },
  {
    id: 'PS-2024-002',
    agentId: 'AGT002',
    agentName: 'Fatima Ndiaye',
    period: 'Janvier 2024',
    grossSalary: 4400,
    deductions: 440,
    netSalary: 3960,
    date: '2024-01-15',
    status: 'generated'
  },
  {
    id: 'PS-2024-003',
    agentId: 'AGT003',
    agentName: 'Kwame Mensah',
    period: 'Janvier 2024',
    grossSalary: 3200,
    deductions: 320,
    netSalary: 2880,
    date: '2024-01-15',
    status: 'generated'
  },
  {
    id: 'PS-2024-004',
    agentId: 'AGT004',
    agentName: 'Aisha Mohammed',
    period: 'Janvier 2024',
    grossSalary: 3800,
    deductions: 380,
    netSalary: 3420,
    date: '2024-01-15',
    status: 'pending'
  },
  {
    id: 'PS-2024-005',
    agentId: 'AGT005',
    agentName: 'Jean-Baptiste Koffi',
    period: 'Janvier 2024',
    grossSalary: 3500,
    deductions: 350,
    netSalary: 3150,
    date: '2024-01-15',
    status: 'generated'
  }
];