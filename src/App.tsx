import 'simplebar-react/dist/simplebar.min.css';
import 'react-lazy-load-image-component/src/effects/blur.css';

import { BrowserRouter } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/lib/integration/react';
import * as Sentry from '@sentry/react';
import { store, persistor } from './redux/store';
import Router from './routes';
import ThemeProvider from './theme';
import SnackbarProvider from './components/snackbar';
import { ThemeSettings } from './components/settings';

Sentry.init({
  dsn: 'https://b9aa232289db46938a0a574c5883657b@o4505115481866240.ingest.sentry.io/4505115482980352',
  integrations: [new Sentry.BrowserTracing(), new Sentry.Replay()],
  // Performance Monitoring
  tracesSampleRate: 1.0, // Capture 100% of the transactions, reduce in production!
  // Session Replay
  replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
  replaysOnErrorSampleRate: 1.0, // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
});

const App = () => (
  <ReduxProvider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <BrowserRouter>
        <ThemeProvider>
          <ThemeSettings>
            <SnackbarProvider>
              <Router />
            </SnackbarProvider>
          </ThemeSettings>
        </ThemeProvider>
      </BrowserRouter>
    </PersistGate>
  </ReduxProvider>
);

export default App;
