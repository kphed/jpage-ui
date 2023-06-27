import { combineReducers } from 'redux';
import storage from 'redux-persist/lib/storage';
import profileReducer from './slices/profile';
import snackbarReducer from './slices/snackbar';

export const rootPersistConfig = {
  key: 'root',
  storage,
  keyPrefix: 'redux-',
  whitelist: [],
};

const rootReducer = combineReducers({
  profile: profileReducer,
  snackbar: snackbarReducer,
});

export default rootReducer;
