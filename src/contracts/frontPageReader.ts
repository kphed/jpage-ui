export const balanceOfConfig: any = (address: `0x${string}`, owner: `0x${string}` = '0x0000000000000000000000000000000000000000') => ({
  address,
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
