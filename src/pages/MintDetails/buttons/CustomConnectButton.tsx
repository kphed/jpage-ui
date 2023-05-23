import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Button } from '@mui/material';

const CustomConnectButton = () => (
  <ConnectButton.Custom>
    {({ account, chain, openChainModal, openConnectModal, authenticationStatus, mounted }) => {
      const ready = mounted && authenticationStatus !== 'loading';
      const connected =
        ready &&
        account &&
        chain &&
        (!authenticationStatus || authenticationStatus === 'authenticated');

      let button;

      if (!connected) {
        button = (
          <Button
            fullWidth
            size="large"
            type="submit"
            variant="contained"
            onClick={openConnectModal}
          >
            Connect Wallet
          </Button>
        );
      } else if (chain && chain.unsupported) {
        button = (
          <Button
            fullWidth
            size="large"
            type="submit"
            variant="contained"
            color="error"
            onClick={openChainModal}
          >
            Unsupported Chain
          </Button>
        );
      }

      return button;
    }}
  </ConnectButton.Custom>
);

export default CustomConnectButton;
