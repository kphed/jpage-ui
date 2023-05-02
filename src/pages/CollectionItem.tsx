import { memo, useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Grid, Container, Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import PlaceholderItemDetails from './PlaceholderItemDetails';
import ItemDetails from './ItemDetails';
import Image from './Image';

const CollectionItem = () => {
  const { collectionAddress, tokenId } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const [product, setProduct]: any = useState({
    owner: '',
    name: '',
    image: '',
    description: '',
    attributes: [],
  });
  const theme = useTheme();

  useEffect(() => {
    if (!product.image && !isLoading) {
      setIsLoading(true);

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

          setProduct({
            owner: ownerOf,
            collectionName: parsedCollectionName,
            ...parsedMetadata,
          });
          setIsLoading(false);
        } catch (err) {
          console.error(err);
        }
      })();
    }
  }, [product, isLoading, setProduct, collectionAddress, tokenId]);

  return (
    <Container maxWidth={false}>
      {product && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6} lg={7}>
            <Box
              sx={{
                '& .slick-slide': {
                  float: theme.direction === 'rtl' ? 'right' : 'left',
                },
              }}
            >
              <Image alt="product" src={product.image} ratio="1/1" sx={{ cursor: 'zoom-in' }} />
            </Box>
          </Grid>

          <Grid item xs={12} md={6} lg={5}>
            <ItemDetails id={tokenId} collectionAddress={collectionAddress} {...product} />
          </Grid>
        </Grid>
      )}

      {isLoading && <PlaceholderItemDetails />}
    </Container>
  );
};

export default memo(CollectionItem);
