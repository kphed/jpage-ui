import { alpha, styled } from '@mui/material/styles';
import { Box, Card, Container, Typography, Stack, Chip, Avatar } from '@mui/material';
import Image from './Image';

const CARDS = [
  {
    icon: ' /assets/icons/home/ic_design.svg',
    title: 'Backward & Forward Compatible',
    description:
      'JPTs can be deployed for both new and existing NFT collections, dramatically reducing user transaction costs.',
  },
  {
    icon: ' /assets/icons/home/ic_make_brand.svg',
    title: 'Hyper Cost-Efficient',
    description:
      'JPTs cost 25-75% less gas to transact with than any existing ERC-721 implementation for most operations.',
  },
  {
    icon: ' /assets/icons/home/ic_development.svg',
    title: 'Extensible & Composable',
    description:
      'JPT code contains only the bare essentials, providing a powerful base upon which developers can build new NFT use cases.',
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

export default function HomeMinimal() {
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
          <Typography variant="h2">JPAGE</Typography>
          <Typography sx={{ color: 'grey.500' }}>
            Make any NFT more gas-efficient with JPage Tokens (JPTs).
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
            <Chip
              color="error"
              onClick={() => window.open('https://j.page/app', '_blank')}
              avatar={
                <Avatar
                  srcSet="/assets/icons/components/ic_art.svg"
                  style={{ backgroundColor: 'transparent', padding: '3px', marginRight: '-8px' }}
                />
              }
              style={{ fontWeight: 'bold' }}
              label="App"
            />
            <Chip
              color="success"
              onClick={() => window.open('https://github.com/kphed', '_blank')}
              avatar={
                <Avatar
                  srcSet="/assets/icons/apps/ic_github.svg"
                  style={{ backgroundColor: 'transparent', padding: '3px', marginRight: '-8px' }}
                />
              }
              style={{ fontWeight: 'bold' }}
              label="Dev"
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
}
