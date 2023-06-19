import { memo, useEffect, useState } from 'react';
import { useAccount, useContractRead, useContractEvent } from 'wagmi';
import { formatUnits } from 'viem';
import { Stack, Divider, Typography, Grid } from '@mui/material';
import { rumasFrontPage } from '../../contracts/constants';
import {
  ownerOfConfig,
  listingsConfig,
  listEventConfig,
  editEventConfig,
  cancelEventConfig,
  buyEventConfig,
} from '../../contracts/frontPage';
import Label from '../../components/label';
import Image from '../../components/Image';
import LoadingScreen from '../../components/loading-screen';
import Buttons from './Buttons';
import RumasImage from './RumasImage';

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
  descriptionTypography: { color: 'text.secondary' },
};

const ItemOwner = memo(({ address, owner, isRedeemed }: any) => {
  const ownedByText = owner
    ? `Owned By ${owner === address ? 'You' : `${owner.slice(0, 8)}...${owner.slice(36)}`}`
    : '';

  return (
    <Label variant="soft" color="success" sx={styles.mintDetails}>
      {isRedeemed ? 'Redeemed' : ownedByText}
    </Label>
  );
});

const Item = ({ name = '', id = null, image = '', attributes = [] }: any) => {
  const { address } = useAccount();
  const [revealedAttributes, setRevealedAttributes] = useState(attributes);
  const {
    data: listing,
    isLoading: listingIsLoading,
    refetch: refetchListing,
  }: any = useContractRead(listingsConfig(rumasFrontPage, id));
  const {
    data: ownerOf,
    isLoading: ownerIsLoading,
    refetch: refetchOwnerOf,
  }: any = useContractRead(ownerOfConfig(rumasFrontPage, id));
  const isListed = listing && listing[1] !== BigInt(0);
  const listingOwner = isListed ? listing[0] : null;
  const listingPrice = listing && formatUnits(listing[1], 18);
  const owner = listingOwner || ownerOf;
  const connected = !!address;
  const connectedOwner = (address && address.toLowerCase()) === (owner && owner.toLowerCase());
  const isRedeemed = owner === '0x0000000000000000000000000000000000000000';
  const eventHandler = (logs: any) => {
    const [log] = logs;
    const listedId = log && log.args && log.args.id;

    if (BigInt(id) === listedId) {
      refetchListing();
      refetchOwnerOf();
    }
  };

  useEffect(() => {
    const fetchAttributes = async () => {
      const response = await fetch(`https://egap.j.page/rumas/${id - 1}`);
      const data = await response.json();
      const formattedData = [
        {
          trait_type: 'Color',
          value: data.color,
        },
        {
          trait_type: 'Blessing',
          value: data.blessing,
        },
        {
          trait_type: 'Background',
          value: data.background,
        },
        {
          trait_type: 'Face',
          value: data.face,
        },
        {
          trait_type: 'Shell',
          value: data.shell,
        },
        {
          trait_type: 'Hat',
          value: data.hat,
        },
      ];

      return formattedData;
    };

    if (id) {
      (async function () {
        const res = await fetchAttributes();

        setRevealedAttributes(res);
      })();
    }
  }, [id]);

  useContractEvent(listEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(editEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(cancelEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(buyEventConfig(rumasFrontPage, eventHandler));

  const [color, _, background, face, shell, hat] = revealedAttributes;

  return listingIsLoading || ownerIsLoading ? (
    <LoadingScreen />
  ) : (
    <Grid container spacing={3}>
      <Grid item xs={12} md={6} lg={7}>
        <RumasImage
          color={color.value}
          background={background.value}
          face={face.value}
          shell={shell.value}
          hat={hat.value}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={5}>
        <Stack spacing={3} sx={styles.stack}>
          <Stack spacing={2}>
            <Stack>
              <Typography variant="overline" component="div" sx={styles.collectionTypography}>
                {name}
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
          {revealedAttributes.length ? (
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

              {revealedAttributes.map((attribute: any) => {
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

export default memo(Item);
