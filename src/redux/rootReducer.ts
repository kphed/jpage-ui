import { combineReducers } from 'redux';
import storage from 'redux-persist/lib/storage';
import snackbarReducer from './slices/snackbar';
import collectionSearchReducer from './slices/collectionSearch';
import collectionReducer from './slices/collection';
import collectionItemReducer from './slices/collectionItem';

export const rootPersistConfig = {
  key: 'root',
  storage,
  keyPrefix: 'redux-',
  whitelist: [],
};

const rootReducer = combineReducers({
  snackbar: snackbarReducer,
  collectionSearch: collectionSearchReducer,
  collection: collectionReducer,
  collectionItem: collectionItemReducer,
});

export default rootReducer;
