import { memo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Grid, Container, Box } from '@mui/material';
import { setItem } from '../redux/slices/collectionItem';
import { setInfo, clearSnackbar, setError } from '../redux/slices/snackbar';
import PlaceholderItemDetails from './PlaceholderItemDetails';
import ItemDetails from './ItemDetails';
import Image from './Image';

const CollectionItem = () => {
  const { collectionAddress, tokenId } = useParams();
  const {
    text: loadingText,
    owner,
    name,
    image,
    description,
    attributes,
  } = useSelector(({ snackbar, collectionItem }: any) => ({
    ...snackbar,
    ...collectionItem,
  }));
  const dispatch = useDispatch();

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
          const { ownerOf, metadata, name: collectionName } = owners[0];
          const parsedMetadata = metadata ? JSON.parse(metadata) : {};
          const parsedCollectionName = collectionName
            ? collectionName.match(/[A-Z][a-z]+/g).join(' ')
            : '';

          if (parsedMetadata.image && parsedMetadata.image.match('ipfs://')) {
            parsedMetadata.image = `https://maroon-elderly-locust-471.mypinata.cloud/ipfs/${
              parsedMetadata.image.split('ipfs://')[1]
            }?pinataGatewayToken=Wf3p-wmhYTNNpZHvK5D0hZ7jH3KmvPq9JX4BRICTSVLRL425XPL5r42mIcARVgvH`;
          }

          dispatch(
            setItem({
              owner: ownerOf,
              collectionName: parsedCollectionName,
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
      {name && (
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
            <ItemDetails
              id={tokenId}
              collectionAddress={collectionAddress}
              owner={owner}
              name={name}
              image={image}
              description={description}
              attributes={attributes}
            />
          </Grid>
        </Grid>
      )}

      {image && <PlaceholderItemDetails />}
    </Container>
  );
};

export default memo(CollectionItem);
