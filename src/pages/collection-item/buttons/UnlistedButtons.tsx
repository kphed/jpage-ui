import { memo } from 'react';
import ListButton from './ListButton';

const UnlistedButtons = ({ id }: { id: number }) => <ListButton id={id} />;

export default memo(UnlistedButtons);
