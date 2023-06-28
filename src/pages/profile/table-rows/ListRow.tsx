import { memo } from 'react';
import Row from './Row';

const ListRow = ({ id, attributes, status }: any) => (
  <Row id={id} attributes={attributes} status={status} />
);

export default memo(ListRow);
