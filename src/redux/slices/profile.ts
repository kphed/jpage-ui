import { createSlice } from '@reduxjs/toolkit';

export const views = {
  GRID: 0,
  LIST: 1,
};

const initialState: any = {
  view: views.GRID,
};

const slice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setView(state, action) {
      return {
        ...state,
        view: action.payload,
      };
    },
  },
});

export const { setView } = slice.actions;

export default slice.reducer;
