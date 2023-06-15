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

export const ownerOfConfig = (contractAddress: `0x${string}`, id: number) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      name: 'ownerOf',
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
  ],
  functionName: 'ownerOf',
  args: [id],
});

export const listingsConfig = (contractAddress: `0x${string}`, id: number) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      name: 'listings',
      outputs: [
        {
          internalType: 'address payable',
          name: 'seller',
          type: 'address',
        },
        {
          internalType: 'uint96',
          name: 'price',
          type: 'uint96',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ],
  functionName: 'listings',
  args: [id],
});
