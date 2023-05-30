import { memo, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setInfo, setError, clearSnackbar } from '../../redux/slices/snackbar';
import { setCollection, clearCollection } from '../../redux/slices/collection';
import CollectionItemsGrid from './CollectionItemsGrid';
import CollectionItem from './CollectionItem';
import PlaceholderCollectionItem from './PlaceholderCollectionItem';

const CollectionItems = ({ collectionAddress }: any) => {
  const { address, cursor, total, items } = useSelector(({ collection }: any) => collection);
  const dispatch = useDispatch();
  const areItemsLoaded = useCallback(
    (index: number) => {
      return !!items[index];
    },
    [items]
  );
  const loadMoreItems: any = useCallback(async () => {
    dispatch(setInfo({ text: 'Loading' }));

    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_API}/tokens/1/${collectionAddress}${
          cursor ? `/${cursor}` : ''
        }`
      );

      const { assets, ...other }: any = await response.json();
      const data = assets
        .map((d: any) => {
          const nft = { ...d };

          if (!nft.metadata) {
            return null;
          }

          if (nft.metadata.image && nft.metadata.image.match('ipfs://')) {
            nft.metadata.image = `${process.env.REACT_APP_IPFS_GATEWAY}/${
              nft.metadata.image.split('ipfs://')[1]
            }?pinataGatewayToken=${process.env.REACT_APP_IPFS_GATEWAY_TOKEN}`;
          }

          return {
            id: nft.tokenId,
            ...nft.metadata,
          };
        })
        .filter((d: any) => d);

      dispatch(
        setCollection({
          address: other.account,
          cursor: other.cursor,
          total: other.total,
          items: [...items, ...data],
        })
      );

      setTimeout(() => dispatch(clearSnackbar()), 1000);
    } catch (err) {
      dispatch(setError({ text: err.message }));

      throw err;
    }
  }, [cursor, collectionAddress, dispatch, items]);

  useEffect(() => {
    const noItems = !items.length;

    if (noItems) {
      loadMoreItems();

      return;
    }

    const collectionHasChanged = address.toLowerCase() !== collectionAddress.toLowerCase();

    // Clear collection state if it has changed
    if (collectionHasChanged && !noItems) {
      dispatch(clearCollection());
    }
  }, [address, dispatch, collectionAddress, loadMoreItems, items.length]);

  return (
    <CollectionItemsGrid
      areItemsLoaded={areItemsLoaded}
      items={items}
      itemCount={total}
      loadMoreItems={loadMoreItems}
    >
      {({ columnIndex, rowIndex, style, data }: any) => {
        const productRow = data[rowIndex];
        const product = productRow && productRow[columnIndex];
        const showSkeleton = !items.length || !product;

        return (
          <div style={{ ...style, padding: 12 }}>
            {showSkeleton ? (
              <PlaceholderCollectionItem />
            ) : (
              <CollectionItem
                id={product.id}
                name={product.name}
                image={product.image}
                collectionAddress={collectionAddress}
              />
            )}
          </div>
        );
      }}
    </CollectionItemsGrid>
  );
};

export default memo(CollectionItems);
