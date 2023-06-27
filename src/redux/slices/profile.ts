import { createSlice } from '@reduxjs/toolkit';

export const batchActions = {
  LIST: 'List',
  EDIT: 'Edit',
  CANCEL: 'Cancel',
  BUY: 'Buy',
};

export const views = {
  GRID: 0,
  LIST: 1,
};

const initialState: any = {
  view: views.GRID,
  batchAction: batchActions.LIST,
  selectedIds: [],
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
    setBatchAction(state, action) {
      return {
        ...state,
        batchAction: action.payload,
      };
    },
  },
});

export const { setView, setBatchAction } = slice.actions;

export default slice.reducer;
