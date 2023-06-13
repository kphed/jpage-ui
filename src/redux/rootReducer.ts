import { combineReducers } from 'redux';
import storage from 'redux-persist/lib/storage';
import snackbarReducer from './slices/snackbar';

export const rootPersistConfig = {
  key: 'root',
  storage,
  keyPrefix: 'redux-',
  whitelist: [],
};

const rootReducer = combineReducers({
  snackbar: snackbarReducer,
});

export default rootReducer;
