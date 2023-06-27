import { memo } from 'react';
import { Stack, IconButton } from '@mui/material';
import Iconify from '../../components/Iconify';
import { maxSupply } from '../../contracts/constants';

interface Props {
  quantity: number;
  setQuantity: any;
  nextId: string;
}

const styles = {
  stack: {
    mb: 0.5,
    py: 0.5,
    px: 0.75,
    width: 96,
    borderRadius: 1,
    border: (theme: any) => `solid 1px ${theme.palette.grey[500]}`,
  },
  buttonEnabled: {
    color: 'white',
  },
  buttonDisabled: {
    color: 'text.secondary',
  },
};

const QuantityIncrementer = ({ quantity, setQuantity, nextId }: Props) => {
  const onIncrease = () => setQuantity(quantity + 1);
  const onDecrease = () => setQuantity(quantity - 1);
  const increaseDisabled = parseInt(nextId, 10) + quantity >= parseInt(maxSupply, 10);
  const decreaseDisabled = quantity === 1;

  return (
    <Stack
      flexShrink={0}
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={styles.stack}
    >
      <IconButton
        size="small"
        color="inherit"
        onClick={onDecrease}
        disabled={decreaseDisabled}
        sx={decreaseDisabled ? styles.buttonDisabled : styles.buttonEnabled}
      >
        <Iconify icon="eva:minus-fill" width={16} />
      </IconButton>

      {quantity}

      <IconButton
        size="small"
        color="inherit"
        onClick={onIncrease}
        disabled={increaseDisabled}
        sx={increaseDisabled ? styles.buttonDisabled : styles.buttonEnabled}
      >
        <Iconify icon="eva:plus-fill" width={16} />
      </IconButton>
    </Stack>
  );
};

export default memo(QuantityIncrementer);
