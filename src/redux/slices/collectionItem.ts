import { createSlice } from '@reduxjs/toolkit';

const initialState: any = {
  id: 0,
  address: '',
  owner: '',
  name: '',
  image: '',
  description: '',
  attributes: [],
  collectionName: '',
  price: '',
};

const slice = createSlice({
  name: 'collectionItem',
  initialState,
  reducers: {
    setItem(state, action) {
      state = {
        ...state,
        ...action.payload,
      };

      return state;
    },
    setItemPrice(state, action) {
      state = {
        ...state,
        price: action.payload,
      };

      return state;
    },
    clearItem() {
      return initialState;
    },
  },
});

export const { setItem, setItemPrice, clearItem } = slice.actions;

export default slice.reducer;
