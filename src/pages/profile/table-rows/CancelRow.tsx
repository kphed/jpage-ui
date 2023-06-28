import { memo } from 'react';
import Row from './Row';
import FloatInput from './FloatInput';

const CancelRow = ({ id, attributes, price, status }: any) => (
  <Row
    id={id}
    attributes={attributes}
    price={price}
    status={status}
    input={<FloatInput disabled label={`${price} ETH`} />}
  />
);

export default memo(CancelRow);
