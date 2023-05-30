import { parseEther } from 'viem';

const {
  REACT_APP_RUMA_CONTRACT_ADDRESS,
  REACT_APP_RUMA_MINT_PRICE,
  REACT_APP_RUMA_MAX_SUPPLY,
}: any = process.env;

export const mintPrice = REACT_APP_RUMA_MINT_PRICE;

export const maxSupply = REACT_APP_RUMA_MAX_SUPPLY;

export const nextIdConfig: any = {
  address: REACT_APP_RUMA_CONTRACT_ADDRESS,
  abi: [
    {
      inputs: [],
      name: 'nextId',
      outputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ],
  functionName: 'nextId',
  structuralSharing: (a: any, b: any) => {
    const aStr = a ? a.toString() : '0';
    const bStr = b ? b.toString() : '0';

    return aStr === bStr ? aStr : bStr;
  },
};

export const mintConfig: any = {
  address: REACT_APP_RUMA_CONTRACT_ADDRESS,
  abi: [
    {
      inputs: [],
      name: 'mint',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
    },
  ],
  functionName: 'mint',
  value: parseEther(REACT_APP_RUMA_MINT_PRICE),
};

export const makeBatchMintConfig: any = (quantity: number) => ({
  address: REACT_APP_RUMA_CONTRACT_ADDRESS,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'quantity',
          type: 'uint256',
        },
      ],
      name: 'batchMint',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
    },
  ],
  args: [quantity],
  functionName: 'batchMint',
  value: parseEther(REACT_APP_RUMA_MINT_PRICE) * BigInt(quantity),
});

export const transactionStateChangeHandler = async ({ tx, snackbar }: any) => {
  const { status, error, waitData, waitError } = tx;
  const { dispatch, setInfo, setSuccess, setError, clearSnackbar } = snackbar;

  if (status === 'loading') {
    dispatch(setInfo('Awaiting user transaction signature'));
  } else if (waitData && !waitError) {
    dispatch(setSuccess(`Transaction confirmed: ${waitData.transactionHash}`));
  } else if (error || waitError) {
    const errorShortMessage = error && error.shortMessage;
    const waitErrorShortMessage = waitError && waitError.shortMessage;

    dispatch(setError(errorShortMessage || waitErrorShortMessage));
  } else if (status === 'idle') {
    dispatch(clearSnackbar());
  }
};
