import { combineReducers } from 'redux';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import productReducer from './slices/product';
import snackbarReducer from './slices/snackbar';
import collectionSearchReducer from './slices/collectionSearch';
import collectionReducer from './slices/collection';

export const rootPersistConfig = {
  key: 'root',
  storage,
  keyPrefix: 'redux-',
  whitelist: [],
};

export const productPersistConfig = {
  key: 'product',
  storage,
  keyPrefix: 'redux-',
  whitelist: ['sortBy', 'checkout'],
};

const rootReducer = combineReducers({
  product: persistReducer(productPersistConfig, productReducer),
  snackbar: snackbarReducer,
  collectionSearch: collectionSearchReducer,
  collection: collectionReducer,
});

export default rootReducer;
