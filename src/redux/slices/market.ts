import { createSlice } from '@reduxjs/toolkit';

export const actions = {
  BUY: 'Buy',
  TAKE_OFFER: 'Take Offer',
  MAKE_OFFER: 'Make Offer',
  CANCEL_OFFER: 'Cancel Offer',
};

export const views = {
  GRID: 0,
  LIST: 1,
};

const initialState: any = {
  view: views.GRID,
  action: actions.BUY,
  selectedIds: {},
};

const slice = createSlice({
  name: 'market',
  initialState,
  reducers: {
    setView(state, action) {
      return {
        ...state,
        view: action.payload,
      };
    },
    setAction(state, action) {
      return {
        ...state,
        action: action.payload,
        selectedIds: {},
      };
    },
    selectId(state, action) {
      const selectedIds = { ...state.selectedIds };

      selectedIds[action.payload.id] = action.payload.price;

      return {
        ...state,
        selectedIds,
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
  },
});

export const { setView, setAction, selectId, unselectId } = slice.actions;

export default slice.reducer;
