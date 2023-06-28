import { memo } from 'react';
import { usePrepareContractWrite } from 'wagmi';
import { rumasFrontPage } from 'src/contracts/constants';
import { editConfig, batchEditConfig } from 'src/contracts/frontPage';
import PreparedButton from './PreparedButton';

const BatchEditButton = ({ ids, prices, refetch }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    batchEditConfig(
      rumasFrontPage,
      ids,
      prices.map((price: any) => `${price}`)
    )
  );

  return config ? (
    <PreparedButton configError={configError} contractWriteConfig={config} refetch={refetch} />
  ) : null;
};

const SingleEditButton = ({ id, price, refetch }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    editConfig(rumasFrontPage, id, price)
  );

  return config ? (
    <PreparedButton configError={configError} contractWriteConfig={config} refetch={refetch} />
  ) : null;
};

const EditButton = ({ ids, prices, refetch }: any) =>
  ids.length === 1 ? (
    <SingleEditButton id={ids[0]} price={prices[0]} refetch={refetch} />
  ) : (
    <BatchEditButton ids={ids} prices={prices} refetch={refetch} />
  );

export default memo(EditButton);
