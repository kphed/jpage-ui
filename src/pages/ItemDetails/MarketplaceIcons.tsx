import { Stack } from '@mui/material';
import Image from '../../components/image';

const MarketplaceIcons = ({ jpage, opensea }: any) => (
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
      alt="J.Page Logo"
      src="/assets/logos/jpage-logo.png"
      sx={{ height: '24px', width: '24px', opacity: jpage ? 1 : 0.25 }}
    />
    <Image
      alt="Opensea Logo"
      src="/assets/logos/opensea-logo.png"
      sx={{ height: '24px', width: '24px', opacity: opensea ? 1 : 0.25 }}
    />
  </Stack>
);

export default MarketplaceIcons;
