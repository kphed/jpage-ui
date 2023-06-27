import { memo } from 'react';
import ListedButtons from './ListedButtons';
import UnlistedButtons from './UnlistedButtons';

const UnredeemedButtons = ({ id, isListed }: { id: number; isListed: boolean }) =>
  isListed ? <ListedButtons id={id} /> : <UnlistedButtons id={id} />;

export default memo(UnredeemedButtons);
