import { useRoutes } from 'react-router-dom';
import DashboardLayout from '../layouts';
import { Home, Collections, CollectionItem, Mint, Account } from './elements';

export default function Router() {
  return useRoutes([
    {
      path: '/',
      element: <Home />,
      // children: [{ element: <Navigate to={PATH_AFTER_LOGIN} replace />, index: true }],
    },
    {
      path: '/app',
      element: <DashboardLayout />,
      children: [
        {
          path: '/app/collections',
          element: <DashboardLayout />,
          children: [
            { path: '', element: <Collections /> },
            { path: ':collectionAddress', element: <Collections /> },
            { path: ':collectionAddress/:tokenId', element: <CollectionItem /> },
          ],
        },
        {
          path: '/app/account',
          element: <DashboardLayout />,
          children: [{ path: '', element: <Account /> }],
        },
        {
          path: '/app/mint',
          element: <DashboardLayout />,
          children: [{ path: '', element: <Mint /> }],
        },
      ],
    },
  ]);
}
