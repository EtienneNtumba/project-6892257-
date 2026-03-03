export const mockUsers = [
  {
    id: 'user-1',
    email: 'jean.dupont@example.com',
    firstName: 'Jean',
    lastName: 'Dupont',
    role: 'user' as const,
    phone: '+243 900 123 456',
    country: 'RDC',
    specialty: 'Vaccination',
    avatar: 'https://ui-avatars.com/api/?name=Jean+Dupont&background=14b8a6&color=fff'
  },
  {
    id: 'user-2',
    email: 'marie.martin@example.com',
    firstName: 'Marie',
    lastName: 'Martin',
    role: 'user' as const,
    phone: '+234 800 234 567',
    country: 'Nigeria',
    specialty: 'Coordination',
    avatar: 'https://ui-avatars.com/api/?name=Marie+Martin&background=14b8a6&color=fff'
  },
  {
    id: 'staff-1',
    email: 'admin@oms-polio.org',
    firstName: 'Admin',
    lastName: 'OMS',
    role: 'staff' as const,
    phone: '+41 22 791 2111',
    country: 'Suisse',
    avatar: 'https://ui-avatars.com/api/?name=Admin+OMS&background=14b8a6&color=fff'
  }
];
