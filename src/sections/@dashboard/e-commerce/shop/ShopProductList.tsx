import { Box, BoxProps } from '@mui/material';
import AutoSizer from 'react-virtualized-auto-sizer';
import { FixedSizeGrid as Grid } from 'react-window';
import { IProduct } from '../../../../@types/product';
import { SkeletonProductItem } from '../../../../components/skeleton';
import ShopProductCard from './ShopProductCard';

interface Props extends BoxProps {
  products: IProduct[];
  loading: boolean;
}

const ProductGrid = ({ data, children }: any) => {
  <AutoSizer>
    {({ height, width }: any) => (
      <Grid
        itemData={data}
        height={height}
        width={width}
        columnWidth={0}
        rowHeight={0}
        columnCount={4}
        rowCount={2}
      >
        {children}
      </Grid>
    )}
  </AutoSizer>;
};

const LoadingProductList = ({ productCount }: any) => (
  <>
    {[...Array(productCount)].map((product, index) =>
      product ? (
        <ShopProductCard key={product.id} style={{}} product={product} />
      ) : (
        <SkeletonProductItem key={index} />
      )
    )}
  </>
);

const ProductList = ({ products }: any) =>
  products.map((product: any, index: any) =>
    product ? (
      <ShopProductCard key={product.id} style={{}} product={product} />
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
