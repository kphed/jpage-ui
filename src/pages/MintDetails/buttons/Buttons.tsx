import { useState } from 'react';
import { Stack, Button } from '@mui/material';
import ListDialog from '../dialogs/ListDialog';

const Buttons = ({ id, owner, collectionAddress, userIsOwner }: any) => {
  const [open, setOpen] = useState(false);
  const openDialog = () => setOpen(true);
  const closeDialog = () => setOpen(false);

  return userIsOwner ? (
    <>
      <ListDialog
        id={id}
        owner={owner}
        collectionAddress={collectionAddress}
        open={open}
        handleClose={closeDialog}
      />
      <Stack direction="row" spacing={2}>
        <Button fullWidth size="large" type="submit" variant="contained" onClick={openDialog}>
          List
        </Button>
      </Stack>
    </>
  ) : (
    <Stack direction="row" spacing={2}>
      <Button
        fullWidth
        disabled={false}
        size="large"
        color="warning"
        variant="contained"
        onClick={() => {}}
        sx={{ whiteSpace: 'nowrap' }}
      >
        Offer
      </Button>

      <Button fullWidth size="large" type="submit" variant="contained">
        Buy
      </Button>
    </Stack>
  );
};

export default Buttons;
