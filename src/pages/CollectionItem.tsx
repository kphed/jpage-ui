import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Grid, Container, Box } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import PlaceholderItemDetails from './PlaceholderItemDetails';
import ItemDetails from './ItemDetails';
import Image from './Image';

const CollectionItem = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [product, setProduct]: any = useState({
    owner: '',
    name: '',
    image: '',
    description: '',
    attributes: [],
  });
  const { collectionAddress, tokenId } = useParams();
  const theme = useTheme();

  useEffect(() => {
    if (!product.name) {
      setIsLoading(true);

      (async () => {
        try {
          const response = await fetch(
            `http://localhost:3001/token/owner/1/${collectionAddress}/${tokenId}`
          );
          const { owners } = await response.json();
          const { ownerOf, metadata } = owners[0];

          setIsLoading(false);
          setProduct({
            owner: ownerOf,
            ...JSON.parse(metadata),
          });
        } catch (err) {
          console.error(err);
        }
      })();
    }
  }, [product, setProduct, collectionAddress, tokenId]);

  return (
    <Container maxWidth="lg">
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
            <ItemDetails
              id={tokenId}
              collectionAddress={collectionAddress}
              owner={product.owner}
              name={product.name}
              description={product.description}
              attributes={product.attributes}
            />
          </Grid>
        </Grid>
      )}

      {isLoading && <PlaceholderItemDetails />}
    </Container>
  );
};

export default CollectionItem;
