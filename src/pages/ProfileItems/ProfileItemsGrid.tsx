import { memo } from 'react';
import AutoSizer from 'react-virtualized-auto-sizer';
import { FixedSizeGrid as Grid } from 'react-window';

const marshallGridData = (data: any[], columnCount: any) => {
  const marshalledData = [];

  for (let i = 0; i < data.length; i += columnCount) {
    marshalledData.push(data.slice(i, i + columnCount));
  }

  return marshalledData;
};

const calculateGridColumnCount = (width: any) => {
  if (width >= 1800) {
    return 7;
  }

  if (width >= 1600) {
    return 6;
  }

  if (width >= 1400) {
    return 5;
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
  // XL
  if (width >= 2000) {
    return 410 + ((width - 2000) / 100) * 25;
  }

  if (width >= 1800) {
    return 390 + ((width - 1800) / 100) * 25;
  }

  if (width >= 1600) {
    return 390 + ((width - 1600) / 100) * 25;
  }

  if (width >= 1400) {
    return 400 + ((width - 1400) / 100) * 25;
  }

  // LG
  if (width >= 1320) {
    return 440 + ((width - 1320) / 100) * 25;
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

  // SM-XS
  if (width >= 360) {
    return 460 + ((width - 380) / 20) * 10;
  }

  // XS
  if (width >= 280) {
    return 400 + ((width - 280) / 20) * 20;
  }

  return 400;
};

const styles = {
  gridContainer: {
    height: '100vh',
    width: '100%',
  },
};

const ProfileItemsGrid = ({ items, children }: { items: number[]; children: any }) => (
  <div style={styles.gridContainer}>
    <AutoSizer>
      {({ height, width }: any) => {
        const columnCount = calculateGridColumnCount(width);
        const marshalledData = marshallGridData(items, columnCount);
        const rowCount = Math.ceil(items.length / columnCount);
        const rowHeight = calculateGridRowHeight(width);

        return (
          <Grid
            className="Grid"
            itemData={marshalledData}
            height={height}
            width={width}
            columnCount={columnCount}
            columnWidth={width / columnCount}
            rowHeight={rowHeight}
            rowCount={rowCount}
          >
            {children}
          </Grid>
        );
      }}
    </AutoSizer>
  </div>
);

export default memo(ProfileItemsGrid);
