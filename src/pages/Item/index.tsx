import { memo } from 'react';
import { Stack, Divider, Typography, Button, Grid, Container } from '@mui/material';
import Label from '../../components/label';
import Image from '../../components/Image';

const styles = {
  container: { paddingBottom: '48px' },
  stack: {
    p: (theme: any) => ({
      md: theme.spacing(0, 5, 0, 2),
    }),
  },
  link: { textDecoration: 'none' },
  collectionTypography: { color: '#2065d1' },
  mintDetails: { textTransform: 'uppercase', mt: 1 },
  divider: { borderStyle: 'dashed' },
  typography: { color: 'text.secondary' },
  label: { textTransform: 'uppercase', mr: 'auto' },
};

const Item = ({ name = '', id = '', image = '', attributes = [] }: any) => {
  return (
    <Container maxWidth={false} style={styles.container}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6} lg={7}>
          <Image alt="Collection item" src={image} ratio="1/1" />
        </Grid>
        <Grid item xs={12} md={6} lg={5}>
          <Stack spacing={3} sx={styles.stack}>
            <Stack spacing={2}>
              <Stack>
                <Typography variant="overline" component="div" sx={styles.collectionTypography}>
                  {name}
                </Typography>
                <Typography variant="h3">{id}</Typography>
                <Stack direction="row">
                  <Label variant="soft" color="error" sx={{ ...styles.mintDetails, mr: 1 }}>
                    0 Minted
                  </Label>
                  <Label variant="soft" color="info" sx={{ ...styles.mintDetails, mr: 1 }}>
                    0 Supply
                  </Label>
                  <Label variant="soft" color="success" sx={styles.mintDetails}>
                    0 Owned By You
                  </Label>
                </Stack>
              </Stack>
              <Stack direction="column" spacing={2}>
                <Typography variant="h5">Price: 0 ETH</Typography>
              </Stack>
            </Stack>
            {attributes.length ? (
              <>
                <Button
                  fullWidth
                  size="large"
                  type="submit"
                  variant="contained"
                  onClick={() => null}
                >
                  Test
                </Button>
                <Divider sx={styles.divider} />
                <Typography variant="overline" sx={styles.typography}>
                  ATTRIBUTES
                </Typography>

                {attributes.map((attribute: any) => {
                  const { trait_type, value } = attribute;

                  return (
                    <Stack
                      key={`${trait_type}: ${value}`}
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Typography variant="subtitle2">{trait_type}</Typography>
                      <div>
                        <Label variant="soft" color="warning" sx={styles.label}>
                          {value || 'None'}
                        </Label>
                      </div>
                    </Stack>
                  );
                })}
              </>
            ) : null}
          </Stack>
        </Grid>
      </Grid>
    </Container>
  );
};

export default memo(Item);
