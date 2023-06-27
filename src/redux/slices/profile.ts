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
  selectedIds: {},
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
    selectId(state, action) {
      return {
        ...state,
        selectedIds: {
          ...state.selectedIds,
          [action.payload.id]: action.payload.value,
        },
      };
    },
    unselectId(state, action) {
      const selectedIds = { ...state.selectedIds };

      delete selectedIds[action.payload];

      return {
        ...state,
        selectedIds,
      };
    },
    updateId(state, action) {
      return {
        ...state,
        selectedIds: {
          ...state.selectedIds,
          [action.payload.id]: action.payload.value,
        },
      };
    },
  },
});

export const { setView, setBatchAction, selectId, unselectId, updateId } = slice.actions;

export default slice.reducer;
