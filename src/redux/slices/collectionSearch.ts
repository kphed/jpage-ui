import { createSlice } from '@reduxjs/toolkit';
import collections from '../../constants/collections';

const initialState: any = {
  query: '',
  results: collections.slice(0, 10),
};

const slice = createSlice({
  name: 'collectionSearch',
  initialState,
  reducers: {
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

export const { setQuery, setResults } = slice.actions;

export default slice.reducer;
