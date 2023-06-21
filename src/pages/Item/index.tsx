import { memo, useEffect, useState } from 'react';
import { useAccount, useContractRead, useContractEvent } from 'wagmi';
import { rumasFrontPage } from '../../contracts/constants';
import {
  ownerOfConfig,
  listingsConfig,
  listEventConfig,
  editEventConfig,
  cancelEventConfig,
  buyEventConfig,
} from '../../contracts/frontPage';
import { fetchAttribute } from '../../contracts/utils';
import LoadingScreen from '../../components/loading-screen';
import LoadedItem from './LoadedItem';

const Item = ({ id = null, attributes = [] }: any) => {
  const { address } = useAccount();
  const [revealedAttributes, setRevealedAttributes] = useState(attributes);
  const {
    data: listing,
    isLoading: listingIsLoading,
    refetch: refetchListing,
  }: any = useContractRead(listingsConfig(rumasFrontPage, id));
  const {
    data: ownerOf,
    isLoading: ownerOfIsLoading,
    refetch: refetchOwnerOf,
  }: any = useContractRead(ownerOfConfig(rumasFrontPage, id));
  const isLoading = listingIsLoading || ownerOfIsLoading;
  const eventHandler = (logs: any) => {
    const [log] = logs;
    const listedId = log && log.args && log.args.id;

    if (BigInt(id) === listedId) {
      refetchListing();
      refetchOwnerOf();
    }
  };

  useEffect(() => {
    if (id) {
      (async () => {
        const res = await fetchAttribute(id);

        setRevealedAttributes(res);
      })();
    }
  }, [id]);

  useContractEvent(listEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(editEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(cancelEventConfig(rumasFrontPage, eventHandler));
  useContractEvent(buyEventConfig(rumasFrontPage, eventHandler));

  return isLoading ? (
    <LoadingScreen />
  ) : (
    <LoadedItem
      id={id}
      listing={listing}
      ownerOf={ownerOf}
      address={address}
      attributes={revealedAttributes}
    />
  );
};

export default memo(Item);
