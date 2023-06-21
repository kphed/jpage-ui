import { memo } from 'react';
import ProfileItemsGrid from './ProfileItemsGrid';
import ProfileItemCard from './ProfileItemCard';
import NoTokens from './NoTokens';

const Connected = ({
  ownedIds,
  listingPrices,
  attributes,
}: {
  ownedIds: number[];
  listingPrices: { [key: number]: `${number}` };
  attributes: {
    [key: number]: { trait_type: string; value: string }[];
  };
}) =>
  ownedIds.length ? (
    <ProfileItemsGrid items={ownedIds}>
      {({ columnIndex, rowIndex, style, data }: any) => {
        const idRow = data[rowIndex];
        const id = idRow && idRow[columnIndex];
        const price = listingPrices && listingPrices[id] ? listingPrices[id] : '0';

        return id && attributes[id] ? (
          <div style={{ ...style, padding: 12 }}>
            <ProfileItemCard id={id} price={price} attributes={attributes[id]} />
          </div>
        ) : null;
      }}
    </ProfileItemsGrid>
  ) : (
    <NoTokens />
  );

export default memo(Connected);
