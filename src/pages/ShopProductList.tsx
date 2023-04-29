import { forwardRef, useState, useEffect, useCallback } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import InfiniteLoader from 'react-window-infinite-loader';
import AutoSizer from 'react-virtualized-auto-sizer';
import { FixedSizeGrid as Grid } from 'react-window';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { Icon } from '@iconify/react';
import { Box, Card, Stack, Fab, Skeleton, Typography } from '@mui/material';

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

const getRatio = (ratio = '1/1') =>
  ({
    '4/3': 'calc(100% / 4 * 3)',
    '3/4': 'calc(100% / 3 * 4)',
    '6/4': 'calc(100% / 6 * 4)',
    '4/6': 'calc(100% / 4 * 6)',
    '16/9': 'calc(100% / 16 * 9)',
    '9/16': 'calc(100% / 9 * 16)',
    '21/9': 'calc(100% / 21 * 9)',
    '9/21': 'calc(100% / 9 * 21)',
    '1/1': '100%',
  }[ratio]);

const styles = {
  gridContainer: {
    height: '100vh',
    width: '100%',
  },
};

const Image = forwardRef<HTMLSpanElement, any>(
  ({ ratio, disabledEffect = false, effect = 'blur', sx, ...other }, ref) => {
    const content = (
      <Box
        component={LazyLoadImage}
        wrapperClassName="wrapper"
        effect={disabledEffect ? undefined : effect}
        placeholderSrc={disabledEffect ? '/assets/transparent.png' : '/assets/placeholder.svg'}
        sx={{ width: 1, height: 1, objectFit: 'cover' }}
        {...other}
      />
    );

    if (ratio) {
      return (
        <Box
          ref={ref}
          component="span"
          sx={{
            width: 1,
            lineHeight: 1,
            display: 'block',
            overflow: 'hidden',
            position: 'relative',
            pt: getRatio(ratio),
            '& .wrapper': {
              top: 0,
              left: 0,
              width: 1,
              height: 1,
              position: 'absolute',
              backgroundSize: 'cover !important',
            },
            ...sx,
          }}
        >
          {content}
        </Box>
      );
    }

    return (
      <Box
        ref={ref}
        component="span"
        sx={{
          lineHeight: 1,
          display: 'block',
          overflow: 'hidden',
          position: 'relative',
          '& .wrapper': {
            width: 1,
            height: 1,
            backgroundSize: 'cover !important',
          },
          ...sx,
        }}
      >
        {content}
      </Box>
    );
  }
);

const SkeletonProductItem = ({ ...other }: any) => (
  <Card {...other}>
    <Skeleton variant="rectangular" sx={{ paddingTop: '100%' }} />
    <Stack spacing={2} sx={{ p: 3 }}>
      <Skeleton variant="text" sx={{ width: 0.5 }} />
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Stack direction="row">
          <Skeleton variant="circular" sx={{ width: 16, height: 16 }} />
          <Skeleton variant="circular" sx={{ width: 16, height: 16 }} />
          <Skeleton variant="circular" sx={{ width: 16, height: 16 }} />
        </Stack>
        <Skeleton variant="text" sx={{ width: 40 }} />
      </Stack>
    </Stack>
  </Card>
);

const Iconify = forwardRef<SVGElement, any>(({ icon, width = 20, sx, ...other }, ref) => (
  <Box ref={ref} component={Icon} icon={icon} sx={{ width, height: width, ...sx }} {...other} />
));

const ShopProductCard = ({ id, name, image, collectionAddress }: any) => (
  <RouterLink to={`/collections/${collectionAddress}/${id}`}>
    <Card
      sx={{
        '&:hover': {
          boxShadow: 20,
        },
        '&:hover .add-cart-btn': {
          opacity: 1,
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          p: 1,
        }}
      >
        <Fab
          color="warning"
          size="medium"
          className="add-cart-btn"
          onClick={() => {}}
          sx={{
            right: 16,
            bottom: 16,
            zIndex: 9,
            opacity: 0,
            position: 'absolute',
            transition: (theme) =>
              theme.transitions.create('all', {
                easing: theme.transitions.easing.easeInOut,
                duration: theme.transitions.duration.shorter,
              }),
          }}
        >
          <Iconify icon="ic:round-add-shopping-cart" />
        </Fab>
        <Image alt={name} src={image} ratio="1/1" sx={{ borderRadius: 1.5 }} />
      </Box>
      <Stack spacing={2.5} sx={{ p: 3 }}>
        <Typography color="inherit" variant="subtitle2" noWrap>
          {name || `#${id}`}
        </Typography>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={0.5} sx={{ typography: 'subtitle1' }} />
        </Stack>
      </Stack>
    </Card>
  </RouterLink>
);

const ProductGrid = ({ areItemsLoaded, items, itemCount, loadMoreItems, children }: any) => (
  <div style={styles.gridContainer}>
    <AutoSizer>
      {({ height, width }: any) => {
        const columnCount = calculateGridColumnCount(width);
        const marshalledData = marshallGridData(items, columnCount);

        return (
          <InfiniteLoader
            isItemLoaded={areItemsLoaded}
            itemCount={itemCount}
            loadMoreItems={loadMoreItems}
          >
            {({ onItemsRendered, ref }: any) => (
              <Grid
                ref={ref}
                onItemsRendered={(props) =>
                  onItemsRendered({
                    overscanStartIndex:
                      props.overscanRowStartIndex * columnCount + props.overscanColumnStartIndex,
                    overscanStopIndex:
                      props.overscanRowStopIndex * columnCount + props.overscanColumnStopIndex,
                    visibleStartIndex:
                      props.visibleRowStartIndex * columnCount + props.visibleColumnStartIndex,
                    visibleStopIndex:
                      props.visibleRowStopIndex * columnCount + props.visibleColumnStopIndex,
                  })
                }
                className="Grid"
                itemData={marshalledData}
                height={height}
                width={width}
                columnCount={columnCount}
                columnWidth={width / columnCount}
                rowHeight={calculateGridRowHeight(width)}
                rowCount={items.length}
              >
                {children}
              </Grid>
            )}
          </InfiniteLoader>
        );
      }}
    </AutoSizer>
  </div>
);

const ShopProductList = ({ collectionAddress }: any) => {
  const [collection, setCollection]: any = useState({});
  const [items, setItems]: any = useState([]);
  const areItemsLoaded = (index: number) => {
    return !!items[index];
  };

  useEffect(() => {
    const collectionAccountLowerCase = collection.account ? collection.account.toLowerCase() : '';
    const collectionAddressLowerCase = collectionAddress ? collectionAddress.toLowerCase() : '';

    if (collectionAccountLowerCase !== collectionAddressLowerCase && items.length) {
      setCollection({});
      setItems([]);
    }
  }, [collection, collectionAddress, items, setCollection, setItems]);

  const loadMoreItems: any = useCallback(
    async (startIndex: number) => {
      if (startIndex === collection.total) {
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:3001/tokens/1/${collectionAddress}${
            collection.cursor ? `/${collection.cursor}` : ''
          }`
        );
        const { assets, ...other } = await response.json();

        setCollection({ ...collection, ...other });

        const data = assets.map((d: any) => {
          const nft = { ...d };

          if (!nft.metadata) {
            return null;
          }

          // Replace ipfs protocol with cloudflare ipfs gateway
          if (nft.metadata.image.match('ipfs://')) {
            nft.metadata.image = `https://cloudflare-ipfs.com/ipfs/${
              nft.metadata.image.split('ipfs://')[1]
            }`;
          }

          return {
            id: nft.tokenId,
            ...nft.metadata,
          };
        });
        const filteredData = data.filter((d: any) => d);

        setItems([...items, ...filteredData]);
      } catch (err) {
        console.error(err);
      }
    },
    [collection, collectionAddress, items]
  );

  useEffect(() => {
    if (!items.length) {
      loadMoreItems(0);
    }
  }, [items, setItems, loadMoreItems]);

  return (
    <ProductGrid
      areItemsLoaded={areItemsLoaded}
      items={items}
      itemCount={collection.total || 1000}
      loadMoreItems={loadMoreItems}
    >
      {({ columnIndex, rowIndex, style, data }: any) => {
        const productRow = data[rowIndex];
        const product = productRow && productRow[columnIndex];
        const showSkeleton = !items.length || !product;

        return (
          <div style={{ ...style, padding: 12 }}>
            {showSkeleton ? (
              <SkeletonProductItem />
            ) : (
              <ShopProductCard
                id={product.id}
                name={product.name}
                image={product.image}
                collectionAddress={collectionAddress}
              />
            )}
          </div>
        );
      }}
    </ProductGrid>
  );
};

export default ShopProductList;
