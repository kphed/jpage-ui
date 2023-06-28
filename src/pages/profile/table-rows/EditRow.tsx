import { memo } from 'react';
import { useDispatch } from 'react-redux';
import { updateId } from '../../../redux/slices/profile';
import FloatInput from './FloatInput';
import Row from './Row';

const EditRow = ({ id, attributes, price, status }: any) => {
  const dispatch = useDispatch();

  return (
    <Row
      id={id}
      attributes={attributes}
      price={price}
      status={status}
      input={
        <FloatInput
          label="Price (ETH)"
          initialValue={0}
          onBlur={() => {}}
          onChange={(e: any) =>
            e.target.value && dispatch(updateId({ id, value: parseFloat(e.target.value) }))
          }
        />
      }
    />
  );
};

export default memo(EditRow);
