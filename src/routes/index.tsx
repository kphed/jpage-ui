import { Navigate, useRoutes } from 'react-router-dom';
import DashboardLayout from '../layouts';
import { PATH_AFTER_LOGIN } from '../config-global';
import { Collections, CollectionItem, Mint, Account } from './elements';

export default function Router() {
  return useRoutes([
    {
      path: '/',
      children: [{ element: <Navigate to={PATH_AFTER_LOGIN} replace />, index: true }],
    },
    {
      path: '/collections',
      element: <DashboardLayout />,
      children: [
        { path: '', element: <Collections /> },
        { path: ':collectionAddress', element: <Collections /> },
        { path: ':collectionAddress/:tokenId', element: <CollectionItem /> },
      ],
    },
    {
      path: '/mint',
      element: <DashboardLayout />,
      children: [
        { path: '', element: <Mint /> },
      ],
    },
    {
      path: '/account',
      element: <DashboardLayout />,
      children: [
        { path: '', element: <Account /> },
      ],
    },
  ]);
}
