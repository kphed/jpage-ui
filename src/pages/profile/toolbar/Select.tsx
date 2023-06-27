import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Box, TextField, MenuItem } from '@mui/material';
import { batchActions, setBatchAction } from '../../../redux/slices/profile';

const styles = {
  container: { display: 'flex', width: '100%' },
  selectPaperProps: {
    maxHeight: 260,
  },
  select: {
    maxWidth: { xs: 120, sm: 120 },
    textTransform: 'capitalize',
  },
  selectItem: {
    mx: 1,
    borderRadius: 0.75,
    typography: 'body2',
    textTransform: 'capitalize',
  },
};

const Select = () => {
  const dispatch = useDispatch();
  const { batchAction } = useSelector((state: any) => state.profile);

  return (
    <Box style={styles.container} justifyContent="flex-end">
      <TextField
        fullWidth
        select
        label="Action"
        value={batchAction}
        onChange={({ target }) => {
          dispatch(setBatchAction(target.value));
        }}
        SelectProps={{
          MenuProps: {
            PaperProps: {
              sx: styles.selectPaperProps,
            },
          },
          sx: { height: '48px' },
        }}
        sx={styles.select}
      >
        {Object.values(batchActions).map((option) => (
          <MenuItem key={option} value={option} sx={styles.selectItem}>
            {option}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
};

export default memo(Select);
