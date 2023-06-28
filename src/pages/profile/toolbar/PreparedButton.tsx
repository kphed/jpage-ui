import { memo } from 'react';
import { Button } from '@mui/material';

const PreparedButton = ({ hasError, contractWrite }: any) => (
  <Button
    style={{ width: '100px' }}
    size="large"
    type="submit"
    variant="contained"
    disabled={hasError}
    onClick={contractWrite}
  >
    Submit
  </Button>
);

export default memo(PreparedButton);
