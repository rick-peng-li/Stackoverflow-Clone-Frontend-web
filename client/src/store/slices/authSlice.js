import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { loadUserData, registerUser, loginUser } from '../../api/authApi';
import setAuthToken from '../../api/setAuthToken';

const initialState = {
  token: localStorage.getItem('token'),
  isAuthenticated: null,
  loading: true,
  user: null,
};

export const loadUser = createAsyncThunk('auth/loadUser', async () => {
  if (localStorage.token) {
    setAuthToken(localStorage.token);
  }
  try {
    const res = await loadUserData();
    return res.data.data;
  } catch (err) {
    throw err;
  }
});

export const register = createAsyncThunk('auth/register', async ({ username, password }, { dispatch }) => {
  try {
    const res = await registerUser(username, password);
    dispatch(showAlert(res.data.message, 'success'));
    dispatch(loadUser());
    return res.data.data;
  } catch (err) {
    dispatch(showAlert(err.response.data.message, 'danger'));
    throw err;
  }
});

export const login = createAsyncThunk('auth/login', async ({ username, password }, { dispatch }) => {
  try {
    const res = await loginUser(username, password);
    dispatch(showAlert(res.data.message, 'success'));
    dispatch(loadUser());
    return res.data.data;
  } catch (err) {
    dispatch(showAlert(err.response.data.message, 'danger'));
    throw err;
  }
});

export const logout = createAsyncThunk('auth/logout', (_, { dispatch }) => {
  dispatch(showAlert('User has logged out', 'success'));
  localStorage.removeItem('token');
  axios.defaults.headers.common['x-auth-token'] = '';
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(loadUser.rejected, (state) => {
        state.isAuthenticated = false;
        state.loading = false;
      })
      .addCase(register.fulfilled, (state, action) => {
        localStorage.setItem('token', action.payload.token);
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(register.rejected, (state) => {
        localStorage.removeItem('token');
        state.token = null;
        state.isAuthenticated = false;
        state.loading = false;
      })
      .addCase(login.fulfilled, (state, action) => {
        localStorage.setItem('token', action.payload.token);
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(login.rejected, (state) => {
        localStorage.removeItem('token');
        state.token = null;
        state.isAuthenticated = false;
        state.loading = false;
      })
      .addCase(logout.fulfilled, (state) => {
        state.token = null;
        state.isAuthenticated = false;
        state.loading = false;
        state.user = null;
      });
  },
});

export const showAlert = (msg, alertType) => ({
  type: 'alert/setAlert',
  payload: { msg, alertType },
});

export default authSlice.reducer;
