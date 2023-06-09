import { useRoutes } from 'react-router-dom';
import DashboardLayout from '../layouts';
import { Home, Mint } from './elements';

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
  ]);
}
