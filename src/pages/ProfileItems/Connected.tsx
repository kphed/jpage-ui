import { memo } from 'react';
import { Box, Typography } from '@mui/material';
import ProfileItemsGrid from './ProfileItemsGrid';
import ProfileItemCard from './ProfileItemCard';

const styles = {
  noTokensBox: { display: 'flex' },
};

const NoTokens = memo(() => (
  <Box style={styles.noTokensBox} justifyContent="center">
    <Typography align="center">The connected account does not have any J.Page Tokens.</Typography>
  </Box>
));

const Connected = ({ ownedIds, listingPrices, revealedAttributes }: any) =>
  ownedIds.length ? (
    <ProfileItemsGrid items={ownedIds}>
      {({ columnIndex, rowIndex, style, data }: any) => {
        const idRow = data[rowIndex];
        const id = idRow && idRow[columnIndex];
        const price = listingPrices && listingPrices[id] ? listingPrices[id] : '0';

        return id ? (
          <div style={{ ...style, padding: 12 }}>
            <ProfileItemCard
              id={id}
              name="J.Page Rumas"
              image="/assets/mint/unrevealed.png"
              price={price}
              attributes={revealedAttributes[id]}
            />
          </div>
        ) : null;
      }}
    </ProfileItemsGrid>
  ) : (
    <NoTokens />
  );

export default memo(Connected);
