import { memo } from 'react';
import { TextField } from '@mui/material';
import { alpha, styled } from '@mui/material/styles';

const CollectionSearchInput = styled(TextField, {
  shouldForwardProp: (prop) => prop !== 'width',
})<any>(({ width, theme }) => ({
  '& fieldset': {
    display: 'none',
  },
  '& .MuiOutlinedInput-root': {
    width,
    border: `solid 1px ${alpha(theme.palette.grey[500], 0.32)}`,
  },
}));

export default memo(CollectionSearchInput);
