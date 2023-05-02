import { createSlice } from '@reduxjs/toolkit';

const initialState: any = {
  owner: '',
  name: '',
  image: '',
  description: '',
  attributes: [],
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
  },
});

export const { setItem } = slice.actions;

export default slice.reducer;
