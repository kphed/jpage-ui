import { Suspense, lazy, ElementType } from 'react';
import LoadingScreen from '../components/loading-screen';

const Loadable = (Component: ElementType) => (props: any) =>
  (
    <Suspense fallback={<LoadingScreen />}>
      <Component {...props} />
    </Suspense>
  );

export const Home = Loadable(lazy(() => import('../pages/Home')));

export const Collections = Loadable(lazy(() => import('../pages/Collections')));

export const CollectionItem = Loadable(lazy(() => import('../pages/CollectionItem')));

export const Account = Loadable(lazy(() => import('../pages/Account')));

export const Mint = Loadable(lazy(() => import('../pages/Mint')));
