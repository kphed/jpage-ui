import { memo } from 'react';
import { formatUnits } from 'viem';
import { Stack, Divider, Typography, Grid } from '@mui/material';
import Label from '../../components/label';
import Buttons from './Buttons';
import RumasImage from './RumasImage';
import ItemOwner from './ItemOwner';
import Image from '../../components/Image';

const styles = {
  stack: {
    p: (theme: any) => ({
      md: theme.spacing(0, 5, 0, 2),
    }),
  },
  collectionTypography: { color: '#2065d1' },
  divider: { borderStyle: 'dashed' },
  typography: { color: 'text.secondary' },
  label: { textTransform: 'uppercase', mr: 'auto' },
  descriptionTypography: { color: 'text.secondary' },
};

const LoadedItem = ({ id, listing, ownerOf, address, attributes }: any) => {
  const [seller, price] = listing;
  const isListed = price !== BigInt(0);
  const listingPrice = formatUnits(price, 18);
  const owner = isListed ? seller : ownerOf;
  const connected = !!address;
  const connectedOwner = address && address.toLowerCase() === owner.toLowerCase();
  const isRedeemed = owner === '0x0000000000000000000000000000000000000000';
  const [color, , background, face, shell, hat] = attributes;

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6} lg={7}>
        {attributes.length ? (
          <RumasImage
            color={color.value}
            background={background.value}
            face={face.value}
            shell={shell.value}
            hat={hat.value}
          />
        ) : (
          <Image alt="product" src="/assets/mint/unrevealed.png" ratio="1/1" />
        )}
      </Grid>
      <Grid item xs={12} md={6} lg={5}>
        <Stack spacing={3} sx={styles.stack}>
          <Stack spacing={2}>
            <Stack>
              <Typography variant="overline" component="div" sx={styles.collectionTypography}>
                J.Page Rumas
              </Typography>
              <Typography variant="h3">#{id}</Typography>
              <Stack direction="row">
                <ItemOwner address={address} owner={owner} isRedeemed={isRedeemed} />
              </Stack>
            </Stack>
            <Stack direction="column" spacing={2}>
              <Typography variant="h5">
                Price: {isListed ? `${listingPrice} ETH` : 'N/A'}
              </Typography>
            </Stack>
          </Stack>
          {attributes.length ? (
            <>
              <Buttons
                id={id}
                connected={connected}
                connectedOwner={connectedOwner}
                isRedeemed={isRedeemed}
                isListed={isListed}
                listingPrice={listingPrice}
              />
              <Divider sx={styles.divider} />
              <Typography variant="overline" sx={styles.descriptionTypography}>
                DESCRIPTION
              </Typography>
              <Typography paragraph>
                Dive into Rumas, a technicolor collection where each blessed talisman is an
                invitation to join our team on a journey to make NFTs more efficient, composable,
                and extensible. Acquire 1 or all 7 colors, and anticipate on-chain blessings when we
                launch on our production release on mainnet.
              </Typography>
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
  );
};

export default memo(LoadedItem);
