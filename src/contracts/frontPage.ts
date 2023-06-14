import { parseEther } from 'viem';

export const nextIdConfig = (contractAddress: `0x${string}`) => ({
  address: contractAddress,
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
});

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

export const mintEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [],
      name: 'Mint',
      type: 'event',
    },
  ],
  eventName: 'Mint',
  listener,
});

export const batchMintEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [],
      name: 'BatchMint',
      type: 'event',
    },
  ],
  eventName: 'BatchMint',
  listener,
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
  args: [BigInt(id), parseEther(price)],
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
      stateMutability: 'nonpayable',
      type: 'function',
      name: 'edit',
    },
  ],
  functionName: 'edit',
  args: [id, parseEther(newPrice)],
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

export const buyConfig = (contractAddress: `0x${string}`, id: number, price: `${number}`) => ({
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
