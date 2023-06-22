import { memo } from 'react';
import { Box, Typography } from '@mui/material';
import MarketItemsGrid from './MarketItemsGrid';
import MarketItemCard from './MarketItemCard';

const MarketItemListings = ({
  listedIds,
  listedPrices,
  attributes,
}: {
  listedIds: number[];
  listedPrices: { [key: number]: `${number}` };
  attributes: { [key: number]: { trait_type: string; value: string }[] };
}) =>
  listedIds.length ? (
    <MarketItemsGrid items={listedIds}>
      {({ columnIndex, rowIndex, style, data }: any) => {
        const idRow = data[rowIndex];
        const id = idRow && idRow[columnIndex];
        const price = listedPrices && listedPrices[id] ? listedPrices[id] : '0';

        return id ? (
          <div style={{ ...style, padding: 12 }}>
            <MarketItemCard
              id={id}
              name="J.Page Rumas"
              image="/assets/mint/unrevealed.png"
              price={price}
              attributes={attributes ? attributes[id] : []}
            />
          </div>
        ) : null;
      }}
    </MarketItemsGrid>
  ) : (
    <Box style={{ display: 'flex' }} justifyContent="center">
      <Typography align="center">There are no listed J.Page Tokens.</Typography>
    </Box>
  );

export default memo(MarketItemListings);
