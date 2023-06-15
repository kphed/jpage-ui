import { memo } from 'react';
import { Button } from '@mui/material';

const EditButton = () => {
  return (
    <Button fullWidth size="large" type="submit" variant="contained" onClick={() => null}>
      Edit
    </Button>
  );
};

export default memo(EditButton);
