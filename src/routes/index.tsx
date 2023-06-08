import { useRoutes } from 'react-router-dom';
import DashboardLayout from '../layouts';
import { Home, Mint, Account } from './elements';

export default function Router() {
  return useRoutes([
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '/app',
      element: <DashboardLayout />,
      children: [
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
