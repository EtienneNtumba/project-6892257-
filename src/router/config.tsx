import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute';

const HomePage = lazy(() => import('../pages/home/page'));
const JobsPage = lazy(() => import('../pages/jobs/page'));
const JobDetailPage = lazy(() => import('../pages/jobs/[id]/page'));
const ApplyJobPage = lazy(() => import('../pages/user/apply/[id]/page'));
const UserApplicationsPage = lazy(() => import('../pages/user/applications/page'));
const UserProfilePage = lazy(() => import('../pages/user/profile/page'));
const PaymentsPage = lazy(() => import('../pages/payments/page'));
const ReportsPage = lazy(() => import('../pages/reports/page'));
const LoginPage = lazy(() => import('../pages/login/page'));
const RegisterPage = lazy(() => import('../pages/register/page'));
const StaffLayout = lazy(() => import('../pages/staff/layout'));
const StaffDashboard = lazy(() => import('../pages/staff/dashboard/page'));
const StaffCandidates = lazy(() => import('../pages/staff/candidates/page'));
const StaffPayments = lazy(() => import('../pages/staff/payments/page'));
const StaffReports = lazy(() => import('../pages/staff/reports/page'));
const StaffEvolution = lazy(() => import('../pages/staff/evolution/page'));
const StaffMap = lazy(() => import('../pages/staff/map/page'));
const StaffJobs = lazy(() => import('../pages/staff/jobs/page'));
const StaffApplications = lazy(() => import('../pages/staff/applications/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/jobs',
    element: <JobsPage />
  },
  {
    path: '/jobs/:id',
    element: <JobDetailPage />
  },
  {
    path: '/user/apply/:id',
    element: <ApplyJobPage />
  },
  {
    path: '/user/applications',
    element: <UserApplicationsPage />
  },
  {
    path: '/user/profile',
    element: <UserProfilePage />
  },
  {
    path: '/payments',
    element: <PaymentsPage />
  },
  {
    path: '/reports',
    element: <ReportsPage />
  },
  {
    path: '/login',
    element: <LoginPage />
  },
  {
    path: '/register',
    element: <RegisterPage />
  },
  {
    path: '/staff',
    element: (
      <ProtectedRoute allowedRoles={['staff']}>
        <StaffLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <StaffDashboard /> },
      { path: 'candidates', element: <StaffCandidates /> },
      { path: 'payments', element: <StaffPayments /> },
      { path: 'reports', element: <StaffReports /> },
      { path: 'evolution', element: <StaffEvolution /> },
      { path: 'map', element: <StaffMap /> },
      { path: 'jobs', element: <StaffJobs /> },
      { path: 'applications', element: <StaffApplications /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
];

export default routes;