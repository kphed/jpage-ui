import { memo } from 'react';
import { Stack, IconButton } from '@mui/material';
import Iconify from '../Iconify';

const { REACT_APP_RUMA_MAX_SUPPLY }: any = process.env;

const QuantityIncrementer = ({
  quantity,
  setQuantity,
  disabledIncrease,
  disabledDecrease,
  sx,
  nextId,
  ...other
}: any) => {
  const onIncrease = () => setQuantity(quantity + 1);
  const onDecrease = () => setQuantity(quantity - 1);
  const increaseDisabled = parseInt(nextId, 10) + quantity >= parseInt(REACT_APP_RUMA_MAX_SUPPLY, 10);
  const decreaseDisabled = quantity === 1;

  return (
    <Stack
      flexShrink={0}
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{
        mb: 0.5,
        py: 0.5,
        px: 0.75,
        width: 96,
        borderRadius: 1,
        border: (theme) => `solid 1px ${theme.palette.grey[500]}`,
        ...sx,
      }}
      {...other}
    >
      <IconButton
        size="small"
        color="inherit"
        onClick={onDecrease}
        disabled={decreaseDisabled}
        sx={{ color: decreaseDisabled ? 'text.secondary' : 'white' }}
      >
        <Iconify icon="eva:minus-fill" width={16} />
      </IconButton>

      {quantity}

      <IconButton
        size="small"
        color="inherit"
        onClick={onIncrease}
        disabled={increaseDisabled}
        sx={{ color: increaseDisabled ? 'text.secondary' : 'white' }}
      >
        <Iconify icon="eva:plus-fill" width={16} />
      </IconButton>
    </Stack>
  );
};

export default memo(QuantityIncrementer);
