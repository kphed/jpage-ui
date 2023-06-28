import { memo } from 'react';
import Row from './Row';

const EditRow = ({ id, attributes, price, status }: any) => (
  <Row id={id} attributes={attributes} price={price} status={status} />
);

export default memo(EditRow);
