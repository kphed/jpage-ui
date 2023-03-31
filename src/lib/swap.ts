import { NftSwapV4 } from '@traderxyz/nft-swap-sdk';

export const getSwap = (provider: any, signer: any) =>
  new NftSwapV4(provider, signer, 1);
