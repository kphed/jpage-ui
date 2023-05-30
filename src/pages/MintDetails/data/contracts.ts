const { REACT_APP_RUMA_CONTRACT_ADDRESS, REACT_APP_RUMA_MINT_PRICE }: any = process.env;

export const mintPrice = REACT_APP_RUMA_MINT_PRICE;

export const nextIdConfig = {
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
