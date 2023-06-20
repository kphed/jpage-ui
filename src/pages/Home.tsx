import { memo } from 'react';
import { alpha, styled } from '@mui/material/styles';
import { Box, Card, Container, Typography, Stack, Chip, Avatar } from '@mui/material';
import Image from '../components/Image';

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

const styles = {
  stack: {
    textAlign: 'center',
    mb: { xs: 5, md: 10 },
  },
  box: { display: 'flex' },
  typographyBox: { maxWidth: '590px' },
  headerTypography: { color: 'grey.500' },
  chipStack: { justifyContent: 'center', alignItems: 'center' },
  chipAvatar: { backgroundColor: 'transparent', padding: '4px', marginRight: '-8px' },
  chipFontBold: { fontWeight: 'bold' },
  cardBox: { xs: 3, lg: 10 },
  boxShadow: {
    boxShadow: (theme: any) => ({
      md: `-40px 40px 80px ${
        theme.palette.mode === 'light'
          ? alpha(theme.palette.grey[500], 0.16)
          : alpha(theme.palette.common.black, 0.4)
      }`,
    }),
  },
  cardImage: { mx: 'auto', width: 48, height: 48 },
  cardTitle: { mt: 8, mb: 2 },
  cardDescription: { color: 'text.secondary' },
  gridTemplateColumns: {
    xs: 'repeat(1, 1fr)',
    md: 'repeat(3, 1fr)',
  },
};

const StyledCard = memo(
  styled(Card)(({ theme }) => ({
    backgroundColor: theme.palette.background.default,
    textAlign: 'center',
    padding: theme.spacing(10, 5),
    [theme.breakpoints.up('md')]: {
      boxShadow: 'none',
    },
  }))
);

const TwitterStyledChip = memo(
  styled(Chip)(() => ({
    backgroundColor: '#28a8e7',
  }))
);

const HomeCard = memo(({ card, index }: any) => (
  <StyledCard
    key={card.title}
    sx={{
      ...(index === 1 && styles.boxShadow),
    }}
  >
    <Image src={card.icon} alt={card.title} sx={styles.cardImage} />
    <Typography variant="h5" sx={styles.cardTitle}>
      {card.title}
    </Typography>
    <Typography sx={styles.cardDescription}>{card.description}</Typography>
  </StyledCard>
));

const Home = () => (
  <StyledRoot>
    <Container>
      <Stack spacing={3} sx={styles.stack}>
        <Typography variant="h2">J.PAGE</Typography>
        <Box style={styles.box} justifyContent="center" alignItems="center">
          <Box style={styles.typographyBox}>
            <Typography sx={styles.headerTypography}>
              Make any ERC-721 NFT more cost-efficient and extensible with J.Page Overlay, a
              rent-free public good that mints NFT-secured tokens with a tiny gas footprint.
            </Typography>
          </Box>
        </Box>
        <Stack spacing={1.5} direction="row" style={styles.chipStack}>
          <Chip
            onClick={() => window.open('/mint')}
            color="primary"
            avatar={
              <Avatar srcSet="/assets/icons/components/ic_art.svg" style={styles.chipAvatar} />
            }
            style={styles.chipFontBold}
            label="Mint"
          />
          <Chip
            color="warning"
            onClick={() => window.open('https://docs.j.page', '_blank')}
            avatar={<Avatar srcSet="/assets/icons/files/ic_file.svg" style={styles.chipAvatar} />}
            style={{ ...styles.chipFontBold, color: '#fff' }}
            label="Docs"
          />
          <TwitterStyledChip
            onClick={() => window.open('https://twitter.com/jpvge', '_blank')}
            avatar={<Avatar srcSet="/assets/icons/apps/ic_twitter.svg" style={styles.chipAvatar} />}
            style={styles.chipFontBold}
            label="jpvge"
          />
        </Stack>
      </Stack>

      <Box
        gap={styles.cardBox}
        display="grid"
        alignItems="center"
        gridTemplateColumns={styles.gridTemplateColumns}
      >
        {CARDS.map((card, index) => (
          <HomeCard card={card} index={index} />
        ))}
      </Box>
    </Container>
  </StyledRoot>
);

export default memo(Home);
