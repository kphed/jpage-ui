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
  console.log('width', width);

  // LG
  if (width >= 1820) {
    return 530 + ((width - 1820) / 100) * 25;
  }

  if (width >= 1620) {
    return 510 + ((width - 1620) / 100) * 25;
  }

  if (width >= 1320) {
    return 440 + ((width - 1220) / 100) * 25;
  }

  if (width >= 1240) {
    return 450 + ((width - 1240) / 20) * 5;
  }

  // MD
  if (width >= 1120) {
    return 430 + ((width - 1120) / 20) * 5;
  }

  if (width >= 1020) {
    return 470 + ((width - 1020) / 20) * 5;
  }

  if (width >= 860) {
    return 430 + ((width - 860) / 20) * 7.5;
  }

  if (width >= 820) {
    return 430 + ((width - 820) / 20) * 10;
  }

  // SM
  if (width >= 720) {
    return 480 + ((width - 720) / 20) * 10;
  }

  if (width >= 620) {
    return 450 + ((width - 620) / 20) * 10;
  }

  if (width >= 520) {
    return 420 + ((width - 520) / 20) * 10;
  }

  // XS
  if (width >= 500) {
    return 560 + ((width - 500) / 20) * 20;
  }

  if (width >= 460) {
    return 540 + ((width - 460) / 20) * 20;
  }

  if (width >= 400) {
    return 500 + ((width - 400) / 20) * 20;
  }

  if (width >= 360) {
    return 470 + ((width - 360) / 20) * 20;
  }

  if (width >= 320) {
    return 450 + ((width - 320) / 20) * 20;
  }

  if (width >= 280) {
    return 430 + ((width - 280) / 20) * 20;
  }

  return 420;
};

const styles = {
  gridContainer: {
    height: '100vh',
    width: '100%',
  },
};

const ProfileItemsGrid = ({ items, children }: any) => (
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
