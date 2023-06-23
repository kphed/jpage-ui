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

export const listEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
      ],
      name: 'List',
      type: 'event',
    },
  ],
  eventName: 'List',
  listener,
});

export const editEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
      ],
      name: 'Edit',
      type: 'event',
    },
  ],
  eventName: 'Edit',
  listener,
});

export const cancelEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
          indexed: false,
        },
      ],
      type: 'event',
      name: 'Cancel',
      anonymous: false,
    },
  ],
  eventName: 'Cancel',
  listener,
});

export const buyEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
      ],
      name: 'Buy',
      type: 'event',
    },
  ],
  eventName: 'Buy',
  listener,
});

export const batchListEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
      ],
      name: 'BatchList',
      type: 'event',
    },
  ],
  eventName: 'BatchList',
  listener,
});

export const batchEditEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
      ],
      name: 'BatchEdit',
      type: 'event',
    },
  ],
  eventName: 'BatchEdit',
  listener,
});

export const batchCancelEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
      ],
      name: 'BatchCancel',
      type: 'event',
    },
  ],
  eventName: 'BatchCancel',
  listener,
});

export const batchBuyEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
      ],
      name: 'BatchBuy',
      type: 'event',
    },
  ],
  eventName: 'BatchBuy',
  listener,
});

export const makeOfferEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'address',
          name: 'maker',
          type: 'address',
        },
      ],
      name: 'MakeOffer',
      type: 'event',
    },
  ],
  eventName: 'MakeOffer',
  listener,
});

export const cancelOfferEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'address',
          name: 'maker',
          type: 'address',
        },
      ],
      name: 'CancelOffer',
      type: 'event',
    },
  ],
  eventName: 'CancelOffer',
  listener,
});

export const takeOfferEventConfig = (contractAddress: `0x${string}`, listener: any) => ({
  address: contractAddress,
  abi: [
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'address',
          name: 'taker',
          type: 'address',
        },
      ],
      name: 'TakeOffer',
      type: 'event',
    },
  ],
  eventName: 'TakeOffer',
  listener,
});
