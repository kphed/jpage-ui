import { createSlice } from '@reduxjs/toolkit';

const variants = ['default', 'info', 'success', 'warning', 'error'];

const initialState: any = {
  text: '',
  variant: variants[0],
};

const slice = createSlice({
  name: 'snackbar',
  initialState,
  reducers: {
    setDefault(state, action) {
      state = {
        text: action.payload,
        variant: variants[0],
      };

      return state;
    },
    setInfo(state, action) {
      state = {
        text: action.payload,
        variant: variants[1],
      };

      return state;
    },
    setSuccess(state, action) {
      state = {
        text: action.payload,
        variant: variants[2],
      };

      return state;
    },
    setWarning(state, action) {
      state = {
        text: action.payload,
        variant: variants[3],
      };

      return state;
    },
    setError(state, action) {
      state = {
        text: action.payload,
        variant: variants[4],
      };

      return state;
    },
    clearSnackbar(state) {
      state = {
        ...initialState,
      };

      return state;
    },
  },
});

export const { setDefault, setInfo, setSuccess, setWarning, setError, clearSnackbar } = slice.actions;

export default slice.reducer;
