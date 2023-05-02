import { createSlice } from '@reduxjs/toolkit';

const initialState: any = {
  address: '',
  cursor: '',
  total: 0,
  items: [],
};

const slice = createSlice({
  name: 'collection',
  initialState,
  reducers: {
    setCollection(state, action) {
      state = {
        ...state,
        ...action.payload,
      };

      return state;
    },
    clearCollection() {
      return initialState;
    },
  },
});

export const { setCollection, clearCollection } = slice.actions;

export default slice.reducer;
