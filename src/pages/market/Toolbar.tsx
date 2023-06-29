import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useBalance } from 'wagmi';
import { parseEther } from 'viem';
import { Box, Stack, Button } from '@mui/material';
import Iconify from '../../components/Iconify';
import BuyButton from './toolbar/BuyButton';
import { views, setView } from '../../redux/slices/market';

const styles = {
  activeButton: { backgroundColor: 'rgba(145, 158, 171,0.2)' },
  activeButtonIcon: { color: '#FFF' },
  inactiveButtonIcon: { color: '#919eab' },
};

const activeButtonProps: any = { color: 'inherit', variant: 'contained', sx: styles.activeButton };

const ToolbarButton = ({ address, ids, totalPrice }: any) => {
  const { data: balance, isFetched } = useBalance({ address });
  const sufficientBalance = balance && isFetched && parseEther(totalPrice) <= balance.value;

  console.log('sufficientBalance', sufficientBalance);

  return sufficientBalance ? (
    <BuyButton ids={ids} totalPrice={totalPrice} />
  ) : (
    <Button style={{ width: '200px' }} size="large" type="submit" variant="contained" disabled>
      Insufficient Balance
    </Button>
  );
};

const Toolbar = ({ address }: any) => {
  const dispatch = useDispatch();
  const { view, selectedIds } = useSelector((state: any) => state.market);
  const isGridView = view === views.GRID;
  const isListView = view === views.LIST;
  const ids = Object.keys(selectedIds);
  const totalPrice = `${Object.values(selectedIds).reduce(
    (total: any, price: any) => total + parseFloat(price),
    0
  )}`;

  return (
    <Box
      style={{ display: 'flex', height: '60px', paddingRight: '12px', marginBottom: '12px' }}
      justifyContent="flex-start"
      alignItems="center"
    >
      <Stack direction="row">
        <Button
          {...(isGridView ? activeButtonProps : {})}
          onClick={() => view !== views.GRID && dispatch(setView(views.GRID))}
        >
          <Iconify
            icon="entypo:grid"
            width={24}
            sx={isGridView ? styles.activeButtonIcon : styles.inactiveButtonIcon}
          />
        </Button>
        <Button
          {...(isListView ? activeButtonProps : {})}
          onClick={() => view !== views.LIST && dispatch(setView(views.LIST))}
        >
          <Iconify
            icon="pepicons-pop:list"
            width={24}
            sx={isListView ? styles.activeButtonIcon : styles.inactiveButtonIcon}
          />
        </Button>
      </Stack>
      {isListView ? (
        <Box style={{ display: 'flex', width: '100%' }} justifyContent="flex-end">
          <ToolbarButton address={address} ids={ids} totalPrice={totalPrice} />
        </Box>
      ) : null}
    </Box>
  );
};

export default memo(Toolbar);
