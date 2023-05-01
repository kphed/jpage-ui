import { useState, useEffect, useCallback } from 'react';
import PlaceholderItem from './PlaceholderItem';
import Item from './Item';
import ItemGrid from './ItemGrid';

const Items = ({ collectionAddress }: any) => {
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
          `${
            process.env.REACT_APP_BACKEND_API || 'http://localhost:3001'
          }/tokens/1/${collectionAddress}${collection.cursor ? `/${collection.cursor}` : ''}`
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
            nft.metadata.image = `https://maroon-elderly-locust-471.mypinata.cloud/ipfs/${
              nft.metadata.image.split('ipfs://')[1]
            }?pinataGatewayToken=Wf3p-wmhYTNNpZHvK5D0hZ7jH3KmvPq9JX4BRICTSVLRL425XPL5r42mIcARVgvH`;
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
    <ItemGrid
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
              <PlaceholderItem />
            ) : (
              <Item
                id={product.id}
                name={product.name}
                image={product.image}
                collectionAddress={collectionAddress}
              />
            )}
          </div>
        );
      }}
    </ItemGrid>
  );
};

export default Items;
