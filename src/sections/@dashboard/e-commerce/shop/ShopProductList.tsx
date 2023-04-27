import AutoSizer from 'react-virtualized-auto-sizer';
import { FixedSizeGrid as Grid } from 'react-window';
import { SkeletonProductItem } from '../../../../components/skeleton';
import ShopProductCard from './ShopProductCard';

const marshallGridData = (data: any[], columnCount: any) => {
  const marshalledData = [];

  for (let i = 0; i < data.length; i += columnCount) {
    marshalledData.push(data.slice(i, i + columnCount));
  }

  return marshalledData;
};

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
  // LG
  if (width >= 1320) {
    return 420 + ((width - 1220) / 100) * 25;
  }

  if (width >= 1240) {
    return 425 + ((width - 1240) / 20) * 5;
  }

  // MD
  if (width >= 1120) {
    return 390 + ((width - 1120) / 20) * 5;
  }

  if (width >= 860) {
    return 400 + ((width - 860) / 20) * 7.5;
  }

  if (width >= 820) {
    return 380 + ((width - 820) / 20) * 10;
  }

  // SM
  if (width >= 520) {
    return 375 + ((width - 520) / 20) * 10;
  }

  // XS
  if (width >= 280) {
    return 400 + ((width - 280) / 20) * 20;
  }

  return 380;
};

const styles = {
  gridContainer: {
    height: '100vh',
    width: '100%',
  },
};

const ProductGrid = ({ data, children }: any) => (
  <div style={styles.gridContainer}>
    <AutoSizer>
      {({ height, width }: any) => {
        const columnCount = calculateGridColumnCount(width);
        const marshalledData = marshallGridData(data, columnCount);

        return (
          <Grid
            className="Grid"
            itemData={marshalledData}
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

const ShopProductList = ({ products, loading }: any) => (
  <ProductGrid data={products}>
    {({ columnIndex, rowIndex, style, data }: any) => {
      const productRow = data[rowIndex];
      const product = productRow && productRow[columnIndex];
      const showSkeleton = loading || !product;

      return (
        <div style={{ ...style, padding: 12 }}>
          {showSkeleton ? <SkeletonProductItem /> : <ShopProductCard product={product} />}
        </div>
      );
    }}
  </ProductGrid>
);

export default ShopProductList;
