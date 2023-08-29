import { memo, useEffect, useCallback } from 'react';
import { useDispatch } from 'react-redux';
import {
  usePrepareContractWrite,
  useContractWrite,
  useWaitForTransaction,
  useAccount,
} from 'wagmi';
import { Button } from '@mui/material';
import { transactionStateChangeHandler } from 'src/contracts/utils';
import { setInfo, setSuccess, setError, clearSnackbar } from 'src/redux/slices/snackbar';

const FS_CONTRACT = '0xD3ea793905002DDe94dfD4217A5887720a51e8EC';
const FS_CONTRACT_ABI = [
  {
    inputs: [
      {
        internalType: 'address',
        name: '_protocol',
        type: 'address',
      },
    ],
    stateMutability: 'nonpayable',
    type: 'constructor',
  },
  {
    inputs: [],
    name: 'InsufficientPayment',
    type: 'error',
  },
  {
    inputs: [],
    name: 'InvalidNumItems',
    type: 'error',
  },
  {
    inputs: [],
    name: 'SpotPriceOverflow',
    type: 'error',
  },
  {
    inputs: [],
    name: 'SpotPriceUnderflow',
    type: 'error',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'trader',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'recipient',
        type: 'address',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'shares',
        type: 'uint256',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'value',
        type: 'uint256',
      },
    ],
    name: 'BuyShares',
    type: 'event',
  },
  {
    anonymous: false,
    inputs: [
      {
        indexed: true,
        internalType: 'address',
        name: 'trader',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        indexed: true,
        internalType: 'address',
        name: 'recipient',
        type: 'address',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'shares',
        type: 'uint256',
      },
      {
        indexed: false,
        internalType: 'uint256',
        name: 'value',
        type: 'uint256',
      },
    ],
    name: 'SellShares',
    type: 'event',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'owner',
        type: 'address',
      },
    ],
    name: 'balanceOf',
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
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        internalType: 'uint128',
        name: 'amount',
        type: 'uint128',
      },
      {
        internalType: 'address',
        name: 'recipient',
        type: 'address',
      },
    ],
    name: 'buyShares',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint128',
        name: 'spotPrice',
        type: 'uint128',
      },
      {
        internalType: 'uint256',
        name: 'numItems',
        type: 'uint256',
      },
    ],
    name: 'getBuyInfo',
    outputs: [
      {
        internalType: 'uint128',
        name: 'newSpotPrice',
        type: 'uint128',
      },
      {
        internalType: 'uint256',
        name: 'inputValue',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'userFee',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'protocolFee',
        type: 'uint256',
      },
    ],
    stateMutability: 'pure',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint128',
        name: 'spotPrice',
        type: 'uint128',
      },
      {
        internalType: 'uint256',
        name: 'numItems',
        type: 'uint256',
      },
    ],
    name: 'getSellInfo',
    outputs: [
      {
        internalType: 'uint128',
        name: 'newSpotPrice',
        type: 'uint128',
      },
      {
        internalType: 'uint256',
        name: 'outputValue',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'userFee',
        type: 'uint256',
      },
      {
        internalType: 'uint256',
        name: 'protocolFee',
        type: 'uint256',
      },
    ],
    stateMutability: 'pure',
    type: 'function',
  },
  {
    inputs: [],
    name: 'protocol',
    outputs: [
      {
        internalType: 'address',
        name: '',
        type: 'address',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
      {
        internalType: 'uint128',
        name: 'amount',
        type: 'uint128',
      },
      {
        internalType: 'address',
        name: 'recipient',
        type: 'address',
      },
    ],
    name: 'sellShares',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'address',
        name: 'user',
        type: 'address',
      },
    ],
    name: 'users',
    outputs: [
      {
        internalType: 'uint128',
        name: 'supply',
        type: 'uint128',
      },
      {
        internalType: 'uint128',
        name: 'price',
        type: 'uint128',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
];

const BuyButton = ({ friendAddress, sharesAmount, sharesValue, buttonText }: any) => {
  const { address } = useAccount();
  const { config, error: configError }: any = usePrepareContractWrite({
    chainId: 8453,
    address: FS_CONTRACT,
    abi: FS_CONTRACT_ABI,
    functionName: 'buyShares',
    args: [friendAddress, BigInt(sharesAmount), address],
    value: sharesValue,
  });
  const { data, error, status, write, reset }: any = useContractWrite(config);
  const { data: waitData, error: waitError }: any = useWaitForTransaction({
    hash: data?.hash,
  });
  const dispatch = useDispatch();
  const onTransactionStateChange = useCallback(
    () =>
      transactionStateChangeHandler({
        tx: { status, data, error, waitError, waitData },
        snackbar: { dispatch, setInfo, setSuccess, setError, clearSnackbar },
        explorerLinkHost: 'basescan.org',
        explorerLinkText: 'Basescan',
      }),
    [dispatch, data, error, status, waitData, waitError]
  );
  const hasError = !!(error || waitError || configError);

  // Reset the transaction if the user rejects the transaction
  if (error && error.shortMessage === 'User rejected the request.') {
    reset();
  }

  useEffect(() => {
    (async () => onTransactionStateChange())();
  }, [onTransactionStateChange]);

  return (
    <Button
      fullWidth
      size="large"
      type="submit"
      variant="contained"
      disabled={hasError}
      onClick={() => write?.()}
    >
      {buttonText}
    </Button>
  );
};

export default memo(BuyButton);
