import { createSlice } from '@reduxjs/toolkit';

const initialState: any = {
  address: '',
  items: [],
};

const slice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    setAddress(state, action) {
      state = {
        ...state,
        address: action.payload,
      };

      return state;
    },
    setItems(state, action) {
      state = {
        ...state,
        items: action.payload,
      };

      return state;
    },
    clearItems(state) {
      state = {
        ...state,
        items: initialState.items,
      };

      return state;
    },
  },
});

export const { setAddress, setItems, clearItems } = slice.actions;

export default slice.reducer;
