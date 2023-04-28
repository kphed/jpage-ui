import { Navigate, useRoutes } from 'react-router-dom';
import DashboardLayout from '../layouts/dashboard';
// config
import { PATH_AFTER_LOGIN } from '../config-global';
//
import { Collections } from './elements';

// ----------------------------------------------------------------------

export default function Router() {
  return useRoutes([
    {
      path: '/',
      children: [{ element: <Navigate to={PATH_AFTER_LOGIN} replace />, index: true }],
    },
    {
      path: '/collections',
      element: <DashboardLayout />,
      children: [{ path: ':collectionAddress', element: <Collections /> }],
    },
    // { path: '*', element: <Navigate to="/404" replace /> },
  ]);
}
