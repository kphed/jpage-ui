import { memo } from 'react';
import { alpha, styled } from '@mui/material/styles';
import { Box, Card, Container, Typography, Stack, Chip, Avatar } from '@mui/material';
import Image from './Image';

const CARDS = [
  {
    icon: ' /assets/icons/home/ic_design.svg',
    title: 'Backwards & Forwards Compatible',
    description: 'Both new and existing ERC-721 NFT collections are supported by J.Page.',
  },
  {
    icon: ' /assets/icons/home/ic_make_brand.svg',
    title: 'Hyper Cost-Efficient',
    description:
      'Save ~20-80% on transaction fees when you use JPTs in place of ERC-721 (for 99% of cases).',
  },
  {
    icon: ' /assets/icons/home/ic_development.svg',
    title: 'P2P Marketplaces',
    description:
      'Every JPT contract is a fully on-chain, zero-fee marketplace; buy and sell without ever relying on 3rd-parties (not even us).',
  },
];

const StyledRoot = styled('div')(({ theme }) => ({
  padding: theme.spacing(10, 0),
  [theme.breakpoints.up('md')]: {
    padding: theme.spacing(15, 0),
  },
}));

const StyledCard = styled(Card)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
  textAlign: 'center',
  padding: theme.spacing(10, 5),
  [theme.breakpoints.up('md')]: {
    boxShadow: 'none',
  },
}));

const TwitterStyledChip = styled(Chip)(({ theme }) => ({
  backgroundColor: '#28a8e7',
}));

const Home = () => {
  return (
    <StyledRoot>
      <Container>
        <Stack
          spacing={3}
          sx={{
            textAlign: 'center',
            mb: { xs: 5, md: 10 },
          }}
        >
          <Typography variant="h2">J.PAGE</Typography>
          <Typography sx={{ color: 'grey.500' }}>
            Make any ERC-721 NFT more efficient and extensible with J.Page Tokens (JPTs).
          </Typography>
          <Stack
            spacing={1.5}
            direction="row"
            style={{ justifyContent: 'center', alignItems: 'center' }}
          >
            <TwitterStyledChip
              onClick={() => window.open('https://twitter.com/jpvge', '_blank')}
              avatar={
                <Avatar
                  srcSet="/assets/icons/apps/ic_twitter.svg"
                  style={{ backgroundColor: 'transparent', padding: '4px', marginRight: '-8px' }}
                />
              }
              style={{ fontWeight: 'bold' }}
              label="jpvge"
            />
          </Stack>
        </Stack>

        <Box
          gap={{ xs: 3, lg: 10 }}
          display="grid"
          alignItems="center"
          gridTemplateColumns={{
            xs: 'repeat(1, 1fr)',
            md: 'repeat(3, 1fr)',
          }}
        >
          {CARDS.map((card, index) => (
            <StyledCard
              sx={{
                ...(index === 1 && {
                  boxShadow: (theme) => ({
                    md: `-40px 40px 80px ${
                      theme.palette.mode === 'light'
                        ? alpha(theme.palette.grey[500], 0.16)
                        : alpha(theme.palette.common.black, 0.4)
                    }`,
                  }),
                }),
              }}
            >
              <Image src={card.icon} alt={card.title} sx={{ mx: 'auto', width: 48, height: 48 }} />
              <Typography variant="h5" sx={{ mt: 8, mb: 2 }}>
                {card.title}
              </Typography>
              <Typography sx={{ color: 'text.secondary' }}>{card.description}</Typography>
            </StyledCard>
          ))}
        </Box>
      </Container>
    </StyledRoot>
  );
};

export default memo(Home);
