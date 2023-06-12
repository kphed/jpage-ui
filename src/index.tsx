import '@rainbow-me/rainbowkit/styles.css';
import './polyfills';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { getDefaultWallets, RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit';
import { configureChains, createConfig, WagmiConfig } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { alchemyProvider } from 'wagmi/providers/alchemy';
import { infuraProvider } from 'wagmi/providers/infura';
import { publicProvider } from 'wagmi/providers/public';
import App from './App';

const { chains, publicClient, webSocketPublicClient } = configureChains(
  [mainnet],
  [
    alchemyProvider({
      apiKey:
        process.env.NODE_ENV !== 'production'
          ? 'XnkzWqO3JbuJmw5n0rvsc0dftWOerxOk'
          : 'pr98FKjypoAURhIxrrRZwvKpBpJq2QDu',
    }),
    infuraProvider({
      apiKey:
        process.env.NODE_ENV !== 'production'
          ? 'b3c6bd7130034bb1ac6b0606ab2beec6'
          : '5579e53e4d644d9b91788b02e8fd2e80',
    }),
    publicProvider(),
  ]
);

console.log(process.env);

const { connectors } = getDefaultWallets({
  appName: 'J.Page',
  projectId: 'jpage',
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
