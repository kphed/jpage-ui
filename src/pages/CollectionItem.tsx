import { memo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Grid, Container, Box } from '@mui/material';
import { setItem, clearItem } from '../redux/slices/collectionItem';
import { setInfo, clearSnackbar, setError } from '../redux/slices/snackbar';
import PlaceholderCollectionItemDetails from './CollectionItemDetails/PlaceholderCollectionItemDetails';
import CollectionItemDetails from './CollectionItemDetails';
import Image from './Image';

const CollectionItem = () => {
  const { collectionAddress, tokenId } = useParams();
  const {
    text: loadingText,
    id,
    address,
    owner,
    name,
    image,
    description,
    attributes,
    collectionName,
  } = useSelector(({ snackbar, collectionItem }: any) => ({
    ...snackbar,
    ...collectionItem,
  }));
  const dispatch = useDispatch();

  useEffect(() => {
    if (image) {
      const collectionChanged = collectionAddress !== address;
      const tokenChanged = tokenId !== id;

      if (collectionChanged || tokenChanged) {
        dispatch(clearItem());
      }
    }
  }, [collectionAddress, address, tokenId, id, image, dispatch]);

  useEffect(() => {
    if (!image && !loadingText) {
      dispatch(setInfo('Loading'));

      (async () => {
        try {
          const response = await fetch(
            `${
              process.env.REACT_APP_BACKEND_API || 'http://localhost:3001'
            }/token/owner/1/${collectionAddress}/${tokenId}`
          );
          const { owners } = await response.json();
          const { ownerOf, metadata, name: _collectionName } = owners[0];
          const parsedMetadata = metadata ? JSON.parse(metadata) : {};
          const collectionNameMatcher = _collectionName
            ? _collectionName.match(/[A-Z][a-z]+/g)
            : '';
          const parsedCollectionName = collectionNameMatcher ? collectionNameMatcher.join(' ') : '';

          if (parsedMetadata.image && parsedMetadata.image.match('ipfs://')) {
            parsedMetadata.image = `${process.env.REACT_APP_IPFS_GATEWAY}/${
              parsedMetadata.image.split('ipfs://')[1]
            }?pinataGatewayToken=${process.env.REACT_APP_IPFS_GATEWAY_TOKEN}`;
          }

          dispatch(
            setItem({
              id: tokenId,
              address: collectionAddress,
              collectionName: parsedCollectionName,
              owner: ownerOf,
              ...parsedMetadata,
            })
          );

          setTimeout(() => dispatch(clearSnackbar()), 1500);
        } catch (err) {
          dispatch(setError(err.message));

          throw err;
        }
      })();
    }
  }, [collectionAddress, dispatch, image, tokenId, loadingText]);

  return (
    <Container maxWidth={false}>
      {image ? (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} lg={7}>
            <Box
              sx={{
                '& .slick-slide': {
                  float: 'left',
                },
              }}
            >
              <Image alt="product" src={image} ratio="1/1" sx={{ cursor: 'zoom-in' }} />
            </Box>
          </Grid>
          <Grid item xs={12} md={6} lg={5}>
            <CollectionItemDetails
              id={tokenId}
              collectionAddress={collectionAddress}
              owner={owner}
              name={name}
              collectionName={collectionName}
              image={image}
              description={description}
              attributes={attributes}
            />
          </Grid>
        </Grid>
      ) : (
        <PlaceholderCollectionItemDetails />
      )}
    </Container>
  );
};

export default memo(CollectionItem);
