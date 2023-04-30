import { Stack } from '@mui/material';
import Image from '../../components/image';

const MarketplaceIcons = () => (
  <Stack
    direction="row"
    alignItems="center"
    spacing={1}
    sx={{
      paddingTop: '8px',
      paddingBottom: '8px',
    }}
  >
    <Image
      alt="Opensea Logo"
      src="/assets/logos/jpage-logo.png"
      sx={{ height: '24px', width: '24px' }}
    />
    <Image
      alt="Opensea Logo"
      src="/assets/logos/opensea-logo.png"
      sx={{ height: '24px', width: '24px', opacity: 0.25 }}
    />
    <Image
      alt="Blur Logo"
      src="/assets/logos/blur-logo.png"
      sx={{ height: '24px', width: '24px', opacity: 0.25 }}
    />
  </Stack>
);

export default MarketplaceIcons;
