import { memo } from 'react';
import { usePrepareContractWrite } from 'wagmi';
import { rumasFrontPage } from 'src/contracts/constants';
import { buyConfig, batchBuyConfig } from 'src/contracts/frontPage';
import PreparedButton from './PreparedButton';

const BatchBuyButton = ({ ids, totalPrice, refetch }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    batchBuyConfig(rumasFrontPage, ids, totalPrice)
  );

  return config ? (
    <PreparedButton configError={configError} contractWriteConfig={config} refetch={refetch} />
  ) : null;
};

const SingleBuyButton = ({ id, totalPrice, refetch }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    buyConfig(rumasFrontPage, id, totalPrice)
  );

  return config ? (
    <PreparedButton configError={configError} contractWriteConfig={config} refetch={refetch} />
  ) : null;
};

const BuyButton = ({ ids, totalPrice, refetch }: any) =>
  ids.length === 1 ? (
    <SingleBuyButton id={ids[0]} totalPrice={totalPrice} refetch={refetch} />
  ) : (
    <BatchBuyButton ids={ids} totalPrice={totalPrice} refetch={refetch} />
  );

export default memo(BuyButton);
