import { memo } from 'react';
import { Button } from '@mui/material';

const EditButton = ({ connected, id }: any) => {
  return (
    <Button fullWidth size="large" type="submit" variant="contained" disabled={!connected} onClick={() => null}>
      Edit
    </Button>
  );
};

export default memo(EditButton);
