import '@rainbow-me/rainbowkit/styles.css';

import type { AppProps } from 'next/app';
import { getDefaultWallets, RainbowKitProvider, darkTheme } from '@rainbow-me/rainbowkit';
import { configureChains, createConfig, WagmiConfig } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { alchemyProvider } from 'wagmi/providers/alchemy';
import { infuraProvider } from 'wagmi/providers/infura';
import { publicProvider } from 'wagmi/providers/public';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/lib/integration/react';
import { store, persistor } from './redux/store';
import ThemeProvider from './theme';
import ThemeSettings from './theme/settings/ThemeSettings';
import SnackbarProvider from './components/snackbar';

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

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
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
        <ReduxProvider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <ThemeProvider>
              <ThemeSettings>
                <SnackbarProvider>
                  <Component {...pageProps} />
                </SnackbarProvider>
              </ThemeSettings>
            </ThemeProvider>
          </PersistGate>
        </ReduxProvider>
      </RainbowKitProvider>
    </WagmiConfig>
  );
}
