import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Grid, Container } from '@mui/material';
import { SkeletonProductDetails } from '../components/skeleton';
import ProductDetailsSummary from './ProductDetailsSummary';
import ProductDetailsCarousel from './ProductDetailsCarousel';

const EcommerceProductDetailsPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [product, setProduct]: any = useState({
    owner: '',
    name: '',
    image: '',
    description: '',
    attributes: [],
  });

  const { collectionAddress, tokenId } = useParams();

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
            <ProductDetailsCarousel image={product.image} />
          </Grid>

          <Grid item xs={12} md={6} lg={5}>
            <ProductDetailsSummary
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

      {isLoading && <SkeletonProductDetails />}
    </Container>
  );
};

export default EcommerceProductDetailsPage;
