import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const initialState = [];

const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    setAlert: (state, action) => {
      const { msg, alertType } = action.payload;
      const id = uuidv4();
      state.push({ msg, alertType, id });
    },
    removeAlert: (state, action) => {
      return state.filter((alert) => alert.id !== action.payload);
    },
  },
});

export const { setAlert, removeAlert } = alertSlice.actions;

export const showAlert = (msg, alertType, timeout = 5000) => (dispatch) => {
  const id = uuidv4();
  dispatch({
    type: 'alert/setAlert',
    payload: { msg, alertType, id },
  });
  setTimeout(() => dispatch({ type: 'alert/removeAlert', payload: id }), timeout);
};

export default alertSlice.reducer;
