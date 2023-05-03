import { Button } from '@mui/material';
import { BigNumber } from 'bignumber.js';
import ListButton from './ListButton';

const toWei = (int: number | string | BigNumber) =>
  new BigNumber(int).multipliedBy(1e18).toFixed(0);

const ListButtons = ({ id, price, collectionAddress }: any) =>
  price.isZero() ? (
    <Button fullWidth size="large" type="submit" variant="contained" disabled>
      List
    </Button>
  ) : (
    <ListButton id={id} collectionAddress={collectionAddress} price={toWei(price)} />
  );

export default ListButtons;
