import { memo } from 'react';
import { alpha, styled } from '@mui/material/styles';
import { Box, Card, Container, Typography, Stack, Chip, Avatar } from '@mui/material';
import Image from './Image';

const CARDS = [
  {
    icon: ' /assets/icons/home/ic_design.svg',
    title: 'Backwards & Forwards Compatible',
    description:
      'Both new and existing ERC-721 NFT collections can reduce gas costs for users and builders with J.Page Overlay.',
  },
  {
    icon: ' /assets/icons/home/ic_make_brand.svg',
    title: 'Hyper Cost-Efficient',
    description:
      'Save up to 80% on transaction gas costs when you use JPO tokens in place of their ERC-721 counterparts.',
  },
  {
    icon: ' /assets/icons/home/ic_development.svg',
    title: 'P2P Marketplaces',
    description:
      'Every JPO contract is a fully on-chain, zero-fee marketplace; buy and sell without ever relying on 3rd-parties (not even us).',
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
          <Box style={{ display: 'flex' }} justifyContent="center" alignItems="center">
            <Box style={{ maxWidth: '590px' }}>
              <Typography sx={{ color: 'grey.500' }}>
                Make any ERC-721 NFT more cost-efficient and extensible with J.Page Overlay, a
                rent-free public good that mints NFT-secured tokens with a tiny gas footprint.
              </Typography>
            </Box>
          </Box>
          <Stack
            spacing={1.5}
            direction="row"
            style={{ justifyContent: 'center', alignItems: 'center' }}
          >
            <Chip
              onClick={() => window.open('https://j.page/mint')}
              color="primary"
              avatar={
                <Avatar
                  srcSet="/assets/icons/components/ic_art.svg"
                  style={{ backgroundColor: 'transparent', padding: '4px', marginRight: '-8px' }}
                />
              }
              style={{ fontWeight: 'bold' }}
              label="Mint"
            />
            <Chip
              color="warning"
              onClick={() => window.open('https://docs.j.page', '_blank')}
              avatar={
                <Avatar
                  srcSet="/assets/icons/files/ic_file.svg"
                  style={{ backgroundColor: 'transparent', padding: '4px', marginRight: '-8px' }}
                />
              }
              style={{ fontWeight: 'bold', color: '#fff' }}
              label="Docs"
            />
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
              key={card.title}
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
