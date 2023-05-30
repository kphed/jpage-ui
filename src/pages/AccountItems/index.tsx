import { memo, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setInfo, setError, clearSnackbar } from '../../redux/slices/snackbar';
import { setAddress, setItems, clearItems } from '../../redux/slices/account';
import AccountItemsGrid from './AccountItemsGrid';
import AccountItem from './AccountItem';
import PlaceholderAccountItem from './PlaceholderAccountItem';

const AccountItems = ({ accountAddress }: any) => {
  const { address, items } = useSelector(({ account }: any) => account);
  const dispatch = useDispatch();
  const areItemsLoaded = useCallback(
    (index: number) => {
      return !!items[index];
    },
    [items]
  );
  const loadMoreItems: any = useCallback(async () => {
    dispatch(
      setInfo({
        text: 'Loading',
      })
    );

    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_API}/account/${accountAddress}`
      );
      const data = await response.json();

      dispatch(setItems(data));

      setTimeout(() => dispatch(clearSnackbar()), 1000);
    } catch (err) {
      dispatch(
        setError({
          text: err.message,
        })
      );

      throw err;
    }
  }, [dispatch, accountAddress]);

  useEffect(() => {
    if (!address && accountAddress) dispatch(setAddress(accountAddress));
  });

  useEffect(() => {
    const noItems = !items.length;

    if (noItems && address) {
      loadMoreItems();

      return;
    }

    const accountHasChanged = address.toLowerCase() !== accountAddress.toLowerCase();

    // Clear collection state if it has changed
    if (accountHasChanged && !noItems) {
      dispatch(clearItems());
    }
  }, [address, dispatch, accountAddress, loadMoreItems, items.length]);

  return (
    <AccountItemsGrid
      areItemsLoaded={areItemsLoaded}
      items={items}
      itemCount={items.length}
      loadMoreItems={loadMoreItems}
    >
      {({ columnIndex, rowIndex, style, data }: any) => {
        const productRow = data[rowIndex];
        const product = productRow && productRow[columnIndex];
        const showSkeleton = !items.length || !product;

        return (
          <div style={{ ...style, padding: 12 }}>
            {showSkeleton ? (
              <PlaceholderAccountItem />
            ) : (
              <AccountItem
                id={product.id}
                name={`Ruma #${product.id}`}
                image="/assets/mint/unrevealed.png"
              />
            )}
          </div>
        );
      }}
    </AccountItemsGrid>
  );
};

export default memo(AccountItems);
