import { parseEther } from 'viem';

export const mintConfig: any = (contractAddress: `0x${string}`, mintPrice: `${number}`) => ({
  address: contractAddress,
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
  value: parseEther(mintPrice),
});

export const batchMintConfig: any = (
  contractAddress: `0x${string}`,
  quantity: number,
  mintPrice: `${number}`
) => ({
  address: contractAddress,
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
  value: BigInt(quantity) * parseEther(mintPrice),
});

export const listConfig = (contractAddress: `0x${string}`, id: number, price: `${number}`) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
        {
          internalType: 'uint96',
          name: 'price',
          type: 'uint96',
        },
      ],
      name: 'list',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  functionName: 'list',
  args: [id, parseEther(price)],
});

export const batchListConfig = (
  contractAddress: `0x${string}`,
  ids: number[],
  prices: any
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
        {
          internalType: 'uint96[]',
          name: 'prices',
          type: 'uint96[]',
        },
      ],
      name: 'batchList',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  functionName: 'batchList',
  args: [ids, prices.map((price: `${number}`) => parseEther(price))],
});

export const editConfig = (contractAddress: `0x${string}`, id: number, newPrice: `${number}`) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
        {
          internalType: 'uint96',
          name: 'newPrice',
          type: 'uint96',
        },
      ],
      name: 'edit',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  functionName: 'edit',
  args: [id, parseEther(newPrice)],
});

export const batchEditConfig = (
  contractAddress: `0x${string}`,
  ids: number[],
  newPrices: `${number}`[]
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
        {
          internalType: 'uint96[]',
          name: 'newPrices',
          type: 'uint96[]',
        },
      ],
      name: 'batchEdit',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  functionName: 'batchEdit',
  args: [ids, newPrices.map((newPrice) => parseEther(newPrice))],
});

export const cancelConfig = (contractAddress: `0x${string}`, id: number) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
      ],
      name: 'cancel',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  functionName: 'cancel',
  args: [id],
});

export const batchCancelConfig = (contractAddress: `0x${string}`, ids: number[]) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
      ],
      name: 'batchCancel',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  functionName: 'batchCancel',
  args: [ids],
});

export const buyConfig: any = (contractAddress: `0x${string}`, id: number, price: `${number}`) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
      ],
      name: 'buy',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
    },
  ],
  functionName: 'buy',
  args: [id],
  value: parseEther(price),
});

export const batchBuyConfig: any = (
  contractAddress: `0x${string}`,
  ids: number[],
  totalPrice: `${number}`
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
      ],
      name: 'batchBuy',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
    },
  ],
  functionName: 'buy',
  args: [ids],
  value: parseEther(totalPrice),
});

export const transferConfig = (contractAddress: `0x${string}`, to: `0x${string}`, id: number) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
      ],
      name: 'transfer',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  function: 'transfer',
  args: [to, id],
});

export const batchTransferConfig = (
  contractAddress: `0x${string}`,
  to: `0x${string}`,
  ids: number[]
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'address[]',
          name: 'to',
          type: 'address[]',
        },
        {
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
      ],
      name: 'batchTransfer',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  function: 'batchTransfer',
  args: [to, ids],
});

export const makeOfferConfig = (
  contractAddress: `0x${string}`,
  offer: `${number}`,
  quantity: number
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'offer',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: 'quantity',
          type: 'uint256',
        },
      ],
      name: 'makeOffer',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
    },
  ],
  function: 'makeOffer',
  args: [parseEther(offer), quantity],
});

export const cancelOfferConfig = (
  contractAddress: `0x${string}`,
  offer: `${number}`,
  quantity: number
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'offer',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: 'quantity',
          type: 'uint256',
        },
      ],
      name: 'cancelOffer',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  function: 'cancelOffer',
  args: [parseEther(offer), quantity],
});

export const takeOfferConfig = (
  contractAddress: `0x${string}`,
  ids: number[],
  maker: `0${string}`,
  offer: `${number}`
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
        {
          internalType: 'address',
          name: 'maker',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'offer',
          type: 'uint256',
        },
      ],
      name: 'takeOffer',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ],
  function: 'takeOffer',
  args: [ids, maker, parseEther(offer)],
});
