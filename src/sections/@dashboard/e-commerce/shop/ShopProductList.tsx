import AutoSizer from 'react-virtualized-auto-sizer';
import { FixedSizeGrid as Grid } from 'react-window';
import { IProduct } from '../../../../@types/product';
import { SkeletonProductItem } from '../../../../components/skeleton';
import ShopProductCard from './ShopProductCard';

interface Props {
  products: IProduct[];
  loading: boolean;
}

const calculateGridColumnCount = (width: any) => {
  if (width >= 1400) {
    return 4;
  }

  if (width >= 1120) {
    return 4;
  }

  if (width >= 820) {
    return 3;
  }

  if (width >= 520) {
    return 2;
  }

  return 1;
};

const calculateGridRowHeight = (width: any) => {
  if (width >= 1320) {
    return 420 + ((width - 1220) / 100) * 25;
  }

  if (width >= 1220) {
    return 420;
  }

  if (width >= 1120) {
    return 400;
  }

  if (width >= 820) {
    return 390;
  }

  if (width >= 520) {
    return 380;
  }

  return 475;
};

const ProductGrid = ({ data, children }: any) => (
  <div
    style={{
      height: '100vh',
      width: '100%',
    }}
  >
    <AutoSizer>
      {({ height, width }: any) => {
        const columnCount = calculateGridColumnCount(width);

        return (
          <Grid
            itemData={data}
            height={height}
            width={width}
            columnCount={columnCount}
            columnWidth={width / columnCount}
            rowHeight={calculateGridRowHeight(width)}
            rowCount={data.length}
          >
            {children}
          </Grid>
        );
      }}
    </AutoSizer>
  </div>
);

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
    <ProductGrid data={[...Array(4), ...Array(4), ...Array(4), ...Array(4)]}>
      {({ columnIndex, rowIndex, style }: any) => (
        <div style={{ ...style, padding: 12 }}>
          <SkeletonProductItem />
        </div>
      )}
    </ProductGrid>
  );
}
