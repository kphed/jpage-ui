import { useState } from 'react';
import {
  Stack,
  Dialog,
  Button,
  TextField,
  Typography,
  ListItemButton,
  InputAdornment,
} from '@mui/material';
import Iconify from '../components/iconify';
import SearchNotFound from '../components/search-not-found';

const InvoiceAddressListDialog = ({ open, selected, onClose, onSelect, addressOptions }: any) => {
  const [searchAddress, setSearchAddress] = useState('');

//   const isNotFound = !dataFiltered.length && !!searchAddress;

  const handleSearchAddress = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchAddress(event.target.value);
  };

  const handleSelectAddress = (address: any | null) => {
    onSelect(address);
    setSearchAddress('');
    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="xs" open={open} onClose={onClose}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ pt: 2.5, px: 3 }}
      >
        <Typography variant="h6"> Select address </Typography>

        <Button
          size="small"
          startIcon={<Iconify icon="eva:plus-fill" />}
          sx={{ alignSelf: 'flex-end' }}
        >
          Add New
        </Button>
      </Stack>

      <Stack sx={{ p: 2.5 }}>
        <TextField
          value={searchAddress}
          onChange={handleSearchAddress}
          placeholder="Search..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
              </InputAdornment>
            ),
          }}
        />
      </Stack>
    </Dialog>
  );
};

export default InvoiceAddressListDialog;
