import { combineReducers } from 'redux';
import storage from 'redux-persist/lib/storage';
import marketReducer from './slices/market';
import profileReducer from './slices/profile';
import snackbarReducer from './slices/snackbar';

export const rootPersistConfig = {
  key: 'root',
  storage,
  keyPrefix: 'redux-',
  whitelist: [],
};

const rootReducer = combineReducers({
  market: marketReducer,
  profile: profileReducer,
  snackbar: snackbarReducer,
});

export default rootReducer;
