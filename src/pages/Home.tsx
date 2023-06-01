import { alpha, styled } from '@mui/material/styles';
import { Box, Card, Container, Typography, Stack } from '@mui/material';
import Image from './Image';

const CARDS = [
  {
    icon: ' /assets/icons/home/ic_design.svg',
    title: 'Backwards & Forwards',
    description: 'Both existing and future NFT collections can benefit from the power of JPTs.',
  },
  {
    icon: ' /assets/icons/home/ic_make_brand.svg',
    title: 'Hyper Cost-Efficient',
    description: 'JPTs cost 25-75% less gas to transact with than any existing ERC-721 implementation.',
  },
  {
    icon: ' /assets/icons/home/ic_development.svg',
    title: 'Maximum Extensibility',
    description:
      'JPT code contains only the bare essentials, providing a powerful base for developers to build upon.',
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
          <Typography component="div" variant="overline" sx={{ color: 'text.disabled' }}>
            JPAGE
          </Typography>
          <Typography variant="h2">
            NFT
            <br /> TRANSPORT
            <br /> LAYER
          </Typography>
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
