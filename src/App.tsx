import 'simplebar-react/dist/simplebar.min.css';
import 'react-lazy-load-image-component/src/effects/blur.css';

import { BrowserRouter } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { PersistGate } from 'redux-persist/lib/integration/react';
import { store, persistor } from './redux/store';
import Router from './routes';
import ThemeProvider from './theme';
import SnackbarProvider from './components/snackbar';
import ThemeSettings from './components/settings/ThemeSettings';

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
