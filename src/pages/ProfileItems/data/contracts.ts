const { REACT_APP_RUMAS_READER_CONTRACT_ADDRESS }: any = process.env;

export const makeOwnedIdsConfig = (address: `0x${string}`) => ({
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
  address: REACT_APP_RUMAS_READER_CONTRACT_ADDRESS as `0x${string}`,
  args: [address],
  functionName: 'ownedIds',
});

export const idsBufferParser = (ids: string) => {
  return ids
    .slice(2)
    .match(/.{1,64}/g)
    ?.map((id) => parseInt(id, 16));
};
