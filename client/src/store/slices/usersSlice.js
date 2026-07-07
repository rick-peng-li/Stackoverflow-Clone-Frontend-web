import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { usersData, profileData } from '../../api/usersApi';

const initialState = {
  users: [],
  profile: null,
  loading: true,
  error: {},
};

export const getUsers = createAsyncThunk('users/getUsers', async (_, { dispatch }) => {
  try {
    const res = await usersData();
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const getProfile = createAsyncThunk('users/getProfile', async (id, { dispatch }) => {
  try {
    const res = await profileData(id);
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getUsers.fulfilled, (state, action) => {
        state.users = action.payload;
        state.loading = false;
      })
      .addCase(getUsers.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.profile = action.payload;
        state.loading = false;
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      });
  },
});

export default usersSlice.reducer;
