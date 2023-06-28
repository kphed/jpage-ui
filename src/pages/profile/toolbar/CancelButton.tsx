import { memo } from 'react';
import { usePrepareContractWrite } from 'wagmi';
import { rumasFrontPage } from 'src/contracts/constants';
import { cancelConfig, batchCancelConfig } from 'src/contracts/frontPage';
import PreparedButton from './PreparedButton';

const BatchCancelButton = ({ ids, refetch }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    batchCancelConfig(rumasFrontPage, ids)
  );

  return config ? (
    <PreparedButton configError={configError} contractWriteConfig={config} refetch={refetch} />
  ) : null;
};

const SingleCancelButton = ({ id, refetch }: any) => {
  const { config, error: configError }: any = usePrepareContractWrite(
    cancelConfig(rumasFrontPage, id)
  );

  return config ? (
    <PreparedButton configError={configError} contractWriteConfig={config} refetch={refetch} />
  ) : null;
};

const CancelButton = ({ ids, refetch }: any) =>
  ids.length === 1 ? (
    <SingleCancelButton id={ids[0]} refetch={refetch} />
  ) : (
    <BatchCancelButton ids={ids} refetch={refetch} />
  );

export default memo(CancelButton);
