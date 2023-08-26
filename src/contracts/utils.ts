import { AbiCoder } from 'ethers';
import { formatUnits } from 'viem';

export const transactionStateChangeHandler = async ({
  tx,
  snackbar,
  successCallback,
  explorerLinkHost,
  explorerLinkText,
}: any) => {
  const { status, data, error, waitData, waitError } = tx;
  const { dispatch, setInfo, setSuccess, setError, clearSnackbar } = snackbar;

  if (status === 'loading') {
    dispatch(setInfo({ text: 'Transaction pending.' }));
  } else if (waitData && !waitError) {
    dispatch(
      setSuccess({
        text: `Transaction successful!`,
        externalLink: `https://${explorerLinkHost || 'etherscan.io'}/tx/${
          waitData.transactionHash
        }`,
        externalLinkText: explorerLinkText || 'Etherscan',
      })
    );

    if (successCallback) successCallback();
  } else if (error || waitError) {
    const errorShortMessage = error && error.shortMessage;
    const waitErrorShortMessage = waitError && waitError.shortMessage;

    if (errorShortMessage === 'User rejected the request.') {
      dispatch(clearSnackbar());

      return;
    }

    dispatch(
      setError({
        text: errorShortMessage || waitErrorShortMessage,
        ...(data
          ? {
              externalLink: `https://${explorerLinkHost || 'etherscan.io'}.io/tx/${data.hash}`,
              externalLinkText: explorerLinkText || 'Etherscan',
            }
          : {}),
      })
    );
  } else if (status === 'idle') {
    dispatch(clearSnackbar());
  }
};

export const decodeAllListings = (listings: string) => {
  if (listings === '0x') return [];

  const abiCoder = AbiCoder.defaultAbiCoder();
  const listingsWithoutPrefix = listings.slice(2).match(/.{1,192}/g);

  return listingsWithoutPrefix?.map((listing) => {
    const data = abiCoder.decode(['uint256', 'address', 'uint96'], `0x${listing}`);

    return {
      id: data[0],
      seller: data[1],
      price: data[2],
    };
  });
};

export const decodeListingsByAccount = (listings: string) => {
  if (listings === '0x') return [];

  const abiCoder = AbiCoder.defaultAbiCoder();
  const listingsWithoutPrefix = listings.slice(2).match(/.{1,128}/g);

  return listingsWithoutPrefix?.map((listing) => {
    const data = abiCoder.decode(['uint256', 'uint96'], `0x${listing}`);

    return {
      id: data[0],
      price: data[1],
    };
  });
};

export const idsBufferParser = (ids: string) => {
  if (!ids) return [];

  return ids === '0x'
    ? []
    : ids
        .slice(2)
        .match(/.{1,64}/g)
        ?.map((id) => parseInt(id, 16));
};

export const formatListingPrices = (
  decodedListings: { id: bigint; price: bigint; seller: `0x${string}` }[] | undefined
) =>
  decodedListings
    ? decodedListings.reduce(
        (acc: any, { id, price }: any) => ({
          ...acc,
          [id]: formatUnits(price, 18),
        }),
        {}
      )
    : {};

export const fetchAttributes = async (ids: number[]) => {
  // Decrement IDs by 1 to match the API, and join them into a comma-separated string
  const requestIds = ids.map((id: number) => id - 1).join(',');

  try {
    const data = await (await fetch(`https://egap.j.page/rumas/many/${requestIds}`)).json();

    return data.reduce(
      (acc: any, { color, blessing, background, face, shell, hat }: any, index: any) => ({
        ...acc,
        [ids[index]]: [
          {
            trait_type: 'Color',
            value: color,
          },
          {
            trait_type: 'Blessing',
            value: blessing,
          },
          {
            trait_type: 'Background',
            value: background,
          },
          {
            trait_type: 'Face',
            value: face,
          },
          {
            trait_type: 'Shell',
            value: shell,
          },
          {
            trait_type: 'Hat',
            value: hat,
          },
        ],
      }),
      {}
    );
  } catch (err) {
    return {};
  }
};

export const fetchAttribute = async (id: number) => {
  try {
    const { color, blessing, background, face, shell, hat } = await (
      await fetch(`https://egap.j.page/rumas/${id - 1}`)
    ).json();

    return [
      {
        trait_type: 'Color',
        value: color,
      },
      {
        trait_type: 'Blessing',
        value: blessing,
      },
      {
        trait_type: 'Background',
        value: background,
      },
      {
        trait_type: 'Face',
        value: face,
      },
      {
        trait_type: 'Shell',
        value: shell,
      },
      {
        trait_type: 'Hat',
        value: hat,
      },
    ];
  } catch (err) {
    return {};
  }
};
