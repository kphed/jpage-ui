const { ERC721Order, NFTOrder } = require('@0x/protocol-utils');
const utils = require('@0x/utils');

const SELL_ORDER_CONSTANTS = {
  // The EVM blockchain that this order is for, in this case Ethereum mainnet.
  chainId: 1,
  // The address of the 0x v4 ExchangeProxy contract on Ethereum.
  verifyingContract: '0xdef1c0ded9bec7f1a1670819833240f027b25eff',
  // Whether to sell or buy the given NFT
  direction: NFTOrder.TradeDirection.SellNFT,
  // This indicates that the seller would like to receive ETH.
  erc20Token: '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee',
  // A null taker address allows anyone to fill this order
  taker: '0x0000000000000000000000000000000000000000'
};

// TODO: Replace this with a real nonce generator
const _generateSmartNonce = () => 420;

// TODO: Replace this with a real expiry generator
const _generateOrderExpiry = () =>
  new utils.BigNumber(Math.floor(Date.now() / 1000 + 3600));

export const createSellOrder = (
  erc20TokenAmount: string,
  erc721Token: string,
  erc721TokenId: number,
  maker: string
) =>
  new ERC721Order({
    ...SELL_ORDER_CONSTANTS,
    // The price, in this case 1 ETH.
    erc20TokenAmount,
    // Address of the ERC721 contract.
    erc721Token,
    // Token ID of the NFT to sell.
    erc721TokenId,
    // Address of the seller. This is also the address that will be
    // signing this order.
    maker,
    // A unique order nonce
    nonce: _generateSmartNonce(),
    // Order expires in one hour
    expiry: _generateOrderExpiry()
  });
