import { Stack, Button, Divider, Typography } from '@mui/material';
import Label from '../components/label';
import Image from '../components/image';

const ProductDetailsSummary = ({ owner, name, description, attributes }: any) => {
  return (
    <Stack
      spacing={3}
      sx={{
        p: (theme) => ({
          md: theme.spacing(0, 5, 0, 2),
        }),
      }}
    >
      <Stack spacing={2}>
        <Stack>
          <Typography variant="h3">{name}</Typography>
          <Typography variant="caption" component="div" sx={{ color: 'text.secondary' }}>
            Owned by {owner.slice(0, 6)}...{owner.slice(owner.length - 6)}
          </Typography>
        </Stack>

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

        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Typography variant="h5">Price: 1.00 ETH</Typography>
        </Stack>
      </Stack>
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

      <Divider sx={{ borderStyle: 'dashed' }} />
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        DESCRIPTION
      </Typography>
      <Typography paragraph>{description}</Typography>
      <Divider sx={{ borderStyle: 'dashed' }} />
      <Typography variant="overline" sx={{ color: 'text.secondary' }}>
        ATTRIBUTES
      </Typography>

      {attributes.map(({ trait_type, value }: any) => (
        <Stack
          key={`${trait_type}: ${value}`}
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Typography variant="subtitle2">{trait_type}</Typography>
          <div>
            <Label variant="soft" color="primary" sx={{ textTransform: 'uppercase', mr: 'auto' }}>
              {value}
            </Label>
          </div>
        </Stack>
      ))}
    </Stack>
  );
};

export default ProductDetailsSummary;
