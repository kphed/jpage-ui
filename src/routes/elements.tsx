import { Suspense, lazy, ElementType } from 'react';
import LoadingScreen from '../components/loading-screen';

const Loadable = (Component: ElementType) => (props: any) =>
  (
    <Suspense fallback={<LoadingScreen />}>
      <Component {...props} />
    </Suspense>
  );

export const Home = Loadable(lazy(() => import('../pages/Home')));

export const Mint = Loadable(lazy(() => import('../pages/Mint')));

export const Profile = Loadable(lazy(() => import('../pages/Profile')));

export const CollectionItem = Loadable(lazy(() => import('../pages/CollectionItem')));

export const Market = Loadable(lazy(() => import('../pages/Market')));

export const ItemsList = Loadable(lazy(() => import('../pages/profile/ItemsList')));
