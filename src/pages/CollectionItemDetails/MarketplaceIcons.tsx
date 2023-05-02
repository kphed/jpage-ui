import { Stack } from '@mui/material';
import Image from '../../components/image';

const MarketplaceIcons = ({ jpage, opensea, id, collectionAddress }: any) => (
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
    <a
      href={`https://opensea.io/assets/ethereum/${collectionAddress}/${id}`}
      target="_blank"
      rel="noreferrer"
    >
      <Image
        alt="Opensea Logo"
        src="/assets/logos/opensea-logo.png"
        sx={{ height: '24px', width: '24px', opacity: opensea ? 1 : 0.25 }}
      />
    </a>
  </Stack>
);

export default MarketplaceIcons;
