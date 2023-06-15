import { useRoutes } from 'react-router-dom';
import DashboardLayout from '../layouts';
import { Home, Mint, Profile, CollectionItem } from './elements';

export default function Router() {
  return useRoutes([
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '/mint',
      element: <DashboardLayout />,
      children: [{ path: '', element: <Mint /> }],
    },
    {
      path: '/profile',
      element: <DashboardLayout />,
      children: [{ path: '', element: <Profile /> }],
    },
    {
      path: '/collection/:collectionAddress/:tokenId',
      element: <DashboardLayout />,
      children: [{ path: '', element: <CollectionItem /> }],
    },
  ]);
}
