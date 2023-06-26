import { memo } from 'react';
import ItemGrid from './AutosizingGrid';
import ItemCard from './ItemCard';

const Items = ({
  ids,
  prices,
  attributes,
}: {
  ids: number[];
  prices: { [key: number]: `${number}` };
  attributes: { [key: number]: { trait_type: string; value: string }[] };
}) => (
  <ItemGrid items={ids}>
    {({ columnIndex, rowIndex, style, data }: any) => {
      const idRow = data[rowIndex];
      const id = idRow && idRow[columnIndex];
      const price = prices && prices[id] ? prices[id] : '0';

      return id && attributes[id] ? (
        <div style={{ ...style, padding: 12 }}>
          <ItemCard id={id} price={price} attributes={attributes[id]} />
        </div>
      ) : null;
    }}
  </ItemGrid>
);

export default memo(Items);
