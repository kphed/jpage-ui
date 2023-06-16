export const balanceOfConfig: any = (
  contractAddress: `0x${string}`,
  owner: `0x${string}` = '0x0000000000000000000000000000000000000000'
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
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
          name: 'balance',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ],
  functionName: 'balanceOf',
  args: [owner],
});

export const ownedIdsConfig = (
  contractAddress: `0x${string}`,
  owner: `0x${string}` = '0x0000000000000000000000000000000000000000'
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
      ],
      name: 'ownedIds',
      outputs: [
        {
          components: [
            {
              internalType: 'bytes',
              name: 'data',
              type: 'bytes',
            },
          ],
          internalType: 'struct DynamicBufferLib.DynamicBuffer',
          name: 'ids',
          type: 'tuple',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ],
  args: [owner],
  functionName: 'ownedIds',
});

export const allListingsConfig = (contractAddress: `0x${string}`) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [],
      name: 'allListings',
      outputs: [
        {
          components: [
            {
              internalType: 'bytes',
              name: 'data',
              type: 'bytes',
            },
          ],
          internalType: 'struct DynamicBufferLib.DynamicBuffer',
          name: 'ids',
          type: 'tuple',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ],
  functionName: 'allListings',
});

export const listingsByAccountConfig = (
  contractAddress: `0x${string}`,
  address: `0x${string}` = '0x0000000000000000000000000000000000000000'
) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
      ],
      name: 'listingsByAccount',
      outputs: [
        {
          components: [
            {
              internalType: 'bytes',
              name: 'data',
              type: 'bytes',
            },
          ],
          internalType: 'struct DynamicBufferLib.DynamicBuffer',
          name: 'ids',
          type: 'tuple',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ],
  functionName: 'listingsByAccount',
  args: [address],
});
