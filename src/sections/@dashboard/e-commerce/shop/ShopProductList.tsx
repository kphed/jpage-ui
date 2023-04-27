// @mui
import { Box, BoxProps } from '@mui/material';
// @type
import { IProduct } from '../../../../@types/product';
// components
import { SkeletonProductItem } from '../../../../components/skeleton';
//
import ShopProductCard from './ShopProductCard';

// ----------------------------------------------------------------------

interface Props extends BoxProps {
  products: IProduct[];
  loading: boolean;
}

const LoadingProductList = ({ productCount }: any) => (
  <>
    {[...Array(productCount)].map((product, index) =>
      product ? (
        <ShopProductCard key={product.id} product={product} />
      ) : (
        <SkeletonProductItem key={index} />
      )
    )}
  </>
);

const ProductList = ({ products }: any) =>
  products.map((product: any, index: any) =>
    product ? (
      <ShopProductCard key={product.id} product={product} />
    ) : (
      <SkeletonProductItem key={index} />
    )
  );

export default function ShopProductList({ products, loading, ...other }: Props) {
  return (
    <Box
      gap={3}
      display="grid"
      gridTemplateColumns={{
        xs: 'repeat(1, 1fr)',
        sm: 'repeat(2, 1fr)',
        md: 'repeat(3, 1fr)',
        lg: 'repeat(4, 1fr)',
      }}
      {...other}
    >
      {loading ? <LoadingProductList productCount={12} /> : <ProductList products={products} />}
    </Box>
  );
}
