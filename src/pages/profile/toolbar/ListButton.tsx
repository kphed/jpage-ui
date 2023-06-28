import { memo } from 'react';
import { usePrepareContractWrite } from 'wagmi';
import { rumasFrontPage } from 'src/contracts/constants';
import { listConfig, batchListConfig } from 'src/contracts/frontPage';
import PreparedButton from './PreparedButton';

const BatchListButton = ({ ids, prices, refetch }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    batchListConfig(
      rumasFrontPage,
      ids,
      prices.map((price: any) => `${price}`)
    )
  );

  return config ? (
    <PreparedButton configError={configError} contractWriteConfig={config} refetch={refetch} />
  ) : null;
};

const SingleListButton = ({ id, price, refetch }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    listConfig(rumasFrontPage, id, price)
  );

  return config ? (
    <PreparedButton configError={configError} contractWriteConfig={config} refetch={refetch} />
  ) : null;
};

const ListButton = ({ ids, prices, refetch }: any) =>
  ids.length === 1 ? (
    <SingleListButton id={ids[0]} price={prices[0]} refetch={refetch} />
  ) : (
    <BatchListButton ids={ids} prices={prices} refetch={refetch} />
  );

export default memo(ListButton);
