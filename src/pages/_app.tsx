import '@rainbow-me/rainbowkit/styles.css';
import 'overlayscrollbars/css/OverlayScrollbars.css';
import 'swiper/css';
import '@/assets/css/scrollbar.css';
import '@/assets/css/globals.css';
import '@/assets/css/range-slider.css';

import type { AppProps } from 'next/app';
import type { NextPageWithLayout } from '@/types';
import Head from 'next/head';
import { ThemeProvider } from 'next-themes';
import ModalsContainer from '@/components/modal-views/container';
import DrawersContainer from '@/components/drawer-views/container';
import SettingsButton from '@/components/settings/settings-button';
import SettingsDrawer from '@/components/settings/settings-drawer';
import { WalletProvider } from '@/lib/hooks/use-connect';

import { getDefaultWallets, RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { configureChains, createClient, WagmiConfig } from 'wagmi';
import { mainnet, polygon, optimism, arbitrum } from 'wagmi/chains';
import { alchemyProvider } from 'wagmi/providers/alchemy';
import { publicProvider } from 'wagmi/providers/public';

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout;
};

const { chains, provider } = configureChains(
  [mainnet, polygon, optimism, arbitrum],
  [
    alchemyProvider({ apiKey: 'XnkzWqO3JbuJmw5n0rvsc0dftWOerxOk' }),
    publicProvider()
  ]
);

const { connectors } = getDefaultWallets({
  appName: 'Moonbase NFTs',
  chains
});

const wagmiClient = createClient({
  autoConnect: true,
  connectors,
  provider
});

function CustomApp({ Component, pageProps }: AppPropsWithLayout) {
  const getLayout = Component.getLayout ?? ((page) => page);

  return (
    <WagmiConfig client={wagmiClient}>
      <RainbowKitProvider chains={chains}>
        <Head>
          {/* maximum-scale 1 meta tag need to prevent ios input focus auto zooming */}
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1 maximum-scale=1"
          />
          <title>Moonbase NFTs</title>
        </Head>
        <ThemeProvider
          attribute="class"
          enableSystem={false}
          defaultTheme="light"
        >
          {getLayout(<Component {...pageProps} />)}
          <SettingsButton />
          <SettingsDrawer />
          <ModalsContainer />
          <DrawersContainer />
        </ThemeProvider>
      </RainbowKitProvider>
    </WagmiConfig>
  );
}

export default CustomApp;
