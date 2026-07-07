import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { allTagsData, singleTagData } from '../../api/tagsApi';

const initialState = {
  tags: [],
  tag: null,
  loading: true,
  error: {},
};

export const getTags = createAsyncThunk('tags/getTags', async (_, { dispatch }) => {
  try {
    const res = await allTagsData();
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const getTag = createAsyncThunk('tags/getTag', async (tagName, { dispatch }) => {
  try {
    const res = await singleTagData(tagName);
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

const tagsSlice = createSlice({
  name: 'tags',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getTags.fulfilled, (state, action) => {
        state.tags = action.payload;
        state.loading = false;
      })
      .addCase(getTags.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(getTag.fulfilled, (state, action) => {
        state.tag = action.payload;
        state.loading = false;
      })
      .addCase(getTag.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      });
  },
});

export default tagsSlice.reducer;
