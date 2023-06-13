import { createSlice } from '@reduxjs/toolkit';

const variants = ['default', 'info', 'success', 'warning', 'error'];

const initialState: any = {
  text: '',
  variant: variants[0],
  externalLink: '',
  externalLinkText: '',
};

const slice = createSlice({
  name: 'snackbar',
  initialState,
  reducers: {
    setDefault(state, action) {
      state = {
        text: action.payload.text,
        variant: variants[0],
        externalLink: action.payload.externalLink,
        externalLinkText: action.payload.externalLinkText,
      };

      return state;
    },
    setInfo(state, action) {
      state = {
        text: action.payload.text,
        variant: variants[1],
        externalLink: action.payload.externalLink,
        externalLinkText: action.payload.externalLinkText,
      };

      return state;
    },
    setSuccess(state, action) {
      state = {
        text: action.payload.text,
        variant: variants[2],
        externalLink: action.payload.externalLink,
        externalLinkText: action.payload.externalLinkText,
      };

      return state;
    },
    setWarning(state, action) {
      state = {
        text: action.payload.text,
        variant: variants[3],
        externalLink: action.payload.externalLink,
        externalLinkText: action.payload.externalLinkText,
      };

      return state;
    },
    setError(state, action) {
      state = {
        text: action.payload.text,
        variant: variants[4],
        externalLink: action.payload.externalLink,
        externalLinkText: action.payload.externalLinkText,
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

export const { setDefault, setInfo, setSuccess, setWarning, setError, clearSnackbar } =
  slice.actions;

export default slice.reducer;
