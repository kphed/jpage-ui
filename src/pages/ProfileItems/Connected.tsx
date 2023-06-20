import { memo } from 'react';
import { Box, Typography } from '@mui/material';
import ProfileItemsGrid from './ProfileItemsGrid';
import ProfileItemCard from './ProfileItemCard';

const Connected = ({ ownedIds, listingPrices, revealedAttributes }: any) =>
  ownedIds && ownedIds.length ? (
    <ProfileItemsGrid items={ownedIds}>
      {({ columnIndex, rowIndex, style, data }: any) => {
        const idRow = data[rowIndex];
        const id = idRow && idRow[columnIndex];
        const price = listingPrices && listingPrices[id] ? listingPrices[id] : '0';

        return (
          <div style={{ ...style, padding: 12 }}>
            {id ? (
              <ProfileItemCard
                id={id}
                name="J.Page Rumas"
                image="/assets/mint/unrevealed.png"
                price={price}
                attributes={revealedAttributes[id]}
              />
            ) : null}
          </div>
        );
      }}
    </ProfileItemsGrid>
  ) : (
    <Box style={{ display: 'flex' }} justifyContent="center">
      <Typography align="center">The connected account does not have any J.Page Tokens.</Typography>
    </Box>
  );

export default memo(Connected);
