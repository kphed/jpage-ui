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
