import { Stack, Typography } from '@mui/material';
import MarketplaceIcons from './MarketplaceIcons';

const Header = ({ name, userIsOwner, owner }: any) => {
  const truncatedAddress = `${owner.slice(0, 6)}...${owner.slice(owner.length - 6)}`;

  return (
    <Stack spacing={2}>
      <Stack>
        <Typography variant="h3">{name}</Typography>
        <Typography variant="caption" component="div" sx={{ color: 'text.secondary' }}>
          Owned by {userIsOwner ? 'you' : truncatedAddress}
        </Typography>
      </Stack>
      <MarketplaceIcons />
      <Stack direction="row" alignItems="center" spacing={0.5}>
        <Typography variant="h5">Price: 1.00 ETH</Typography>
      </Stack>
    </Stack>
  );
};

export default Header;
