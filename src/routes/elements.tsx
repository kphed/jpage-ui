import { Suspense, lazy, ElementType } from 'react';
import LoadingScreen from '../components/loading-screen';

const Loadable = (Component: ElementType) => (props: any) =>
  (
    <Suspense fallback={<LoadingScreen />}>
      <Component {...props} />
    </Suspense>
  );

export const Home = Loadable(lazy(() => import('../pages/Home')));

export const Account = Loadable(lazy(() => import('../pages/Account')));

export const Mint = Loadable(lazy(() => import('../pages/Mint')));
