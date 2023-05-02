import { createSlice } from '@reduxjs/toolkit';
import collections from '../../constants/collections';

const initialState: any = {
  open: false,
  query: '',
  results: collections.slice(0, 10),
};

const slice = createSlice({
  name: 'collectionSearch',
  initialState,
  reducers: {
    setOpen(state) {
      return {
        ...state,
        open: true,
      };
    },
    setClose(state) {
      return {
        ...state,
        open: false,
      };
    },
    setQuery(state, action) {
      state = {
        ...state,
        query: action.payload,
      };

      return state;
    },
    setResults(state, action) {
      state = {
        ...state,
        results: action.payload,
      };

      return state;
    },
  },
});

export const { setOpen, setClose, setQuery, setResults } = slice.actions;

export default slice.reducer;
