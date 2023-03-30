const { ERC721Order, NFTOrder } = require('@0x/protocol-utils');
const utils = require('@0x/utils');
const { ethers } = require('ethers');
const { BigNumber } = require('bignumber.js');

const abiCoder = ethers.utils.defaultAbiCoder;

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

const BUY_ORDER_CONSTANTS = {
  // The EVM blockchain that this order is for, in this case Ethereum mainnet.
  chainId: 1,
  // The address of the 0x v4 ExchangeProxy contract on Ethereum.
  verifyingContract: '0xdef1c0ded9bec7f1a1670819833240f027b25eff',
  // Whether to sell or buy the given NFT
  direction: NFTOrder.TradeDirection.BuyNFT,
  // This indicates that the seller would like to receive ETH.
  erc20Token: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
  // A null taker address allows anyone to fill this order
  taker: '0x0000000000000000000000000000000000000000'
};

// TODO: Replace this with a real nonce generator
// https://docs.0x.org/protocol/docs/exchange-proxy/features/erc721orders#gas-optimized-nonces
const _generateSmartNonce = () => 420;

// TODO: Replace this with a real expiry generator
const _generateOrderExpiry = (secondsUntilOrderExpiration: number) =>
  new utils.BigNumber(
    Math.floor(Date.now() / 1000 + secondsUntilOrderExpiration)
  );

// TODO: Consider splitting up fee payments into multiple array elements
const _generateSellerFeeData = (
  erc20TokenAmount: string,
  collectionOwner: string,
  protocol: string,
  collectionRoyaltyPercent: number,
  protocolSellerFeePercent: number
) => {
  const amountBN = new BigNumber(erc20TokenAmount);

  return abiCoder.encode(
    ['address', 'address', 'uint256', 'uint256'],
    [
      collectionOwner,
      protocol,
      amountBN.multipliedBy(collectionRoyaltyPercent).dividedBy(100).toFixed(),
      amountBN.multipliedBy(protocolSellerFeePercent).dividedBy(100).toFixed()
    ]
  );
};

export const createSellOrder = (
  erc20TokenAmount: string,
  erc721Token: string,
  erc721TokenId: number,
  maker: string,
  secondsUntilOrderExpiration: number
) =>
  new ERC721Order({
    ...SELL_ORDER_CONSTANTS,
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
    // If secondsUntilOrderExpiration is 3600, order expires in one hour
    expiry: _generateOrderExpiry(secondsUntilOrderExpiration),
    fees: _generateSellerFeeData(erc20TokenAmount, '', '', 0, 0)
  });

export const createBuyOrder = (
  erc20TokenAmount: string,
  erc721Token: string,
  erc721TokenId: number,
  maker: string,
  secondsUntilOrderExpiration: number
) =>
  new ERC721Order({
    ...BUY_ORDER_CONSTANTS,
    erc20TokenAmount,
    // Address of the ERC721 contract.
    erc721Token,
    // Token ID of the NFT to sell.
    erc721TokenId,
    // Address of the buyer. This is also the address that will be
    // signing this order.
    maker,
    // A unique order nonce
    nonce: _generateSmartNonce(),
    // If secondsUntilOrderExpiration is 3600, order expires in one hour
    expiry: _generateOrderExpiry(secondsUntilOrderExpiration),
    fees: _generateSellerFeeData(erc20TokenAmount, '', '', 0, 0)
  });
