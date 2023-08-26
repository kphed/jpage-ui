import '@rainbow-me/rainbowkit/styles.css';
import './polyfills';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { getDefaultWallets, RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit';
import { configureChains, createConfig, WagmiConfig } from 'wagmi';
import { mainnet, base } from 'wagmi/chains';
import { alchemyProvider } from 'wagmi/providers/alchemy';
import { infuraProvider } from 'wagmi/providers/infura';
import { publicProvider } from 'wagmi/providers/public';
import { jsonRpcProvider } from 'wagmi/providers/jsonRpc';
import App from './App';

const { chains, publicClient, webSocketPublicClient } = configureChains(
  [mainnet, base],
  [
    alchemyProvider({
      apiKey:
        process.env.NODE_ENV !== 'production'
          ? 'XnkzWqO3JbuJmw5n0rvsc0dftWOerxOk'
          : 'pr98FKjypoAURhIxrrRZwvKpBpJq2QDu',
    }),
    alchemyProvider({
      apiKey: 'AUc0cKMZTd5kpyK56rmXy4AIQTww55vU',
    }),
    infuraProvider({
      apiKey:
        process.env.NODE_ENV !== 'production'
          ? 'b3c6bd7130034bb1ac6b0606ab2beec6'
          : 'bec7d7e8d25a4f528de5ce822a70791c',
    }),
    publicProvider(),
  ]
);

const { connectors } = getDefaultWallets({
  appName: 'J.Page',
  projectId: '36061741206ba03678c4c74e88801d6b',
  chains,
});

const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
  webSocketPublicClient,
});

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <WagmiConfig config={wagmiConfig}>
      <RainbowKitProvider
        chains={chains}
        theme={darkTheme({
          accentColor: '#00AB55',
          accentColorForeground: 'white',
          borderRadius: 'large',
          fontStack: 'system',
          overlayBlur: 'small',
        })}
      >
        <App />
      </RainbowKitProvider>
    </WagmiConfig>
  </React.StrictMode>
);
