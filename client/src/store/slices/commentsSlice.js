import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { allCommentsData, createSingleComment, deleteSingleComment } from '../../api/commentsApi';

const initialState = {
  comments: [],
  loading: true,
  error: {},
};

export const getComments = createAsyncThunk('comments/getComments', async (id, { dispatch }) => {
  try {
    const res = await allCommentsData(id);
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const addComment = createAsyncThunk('comments/addComment', async ({ postId, formData }, { dispatch }) => {
  try {
    const res = await createSingleComment(postId, formData);
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const deleteComment = createAsyncThunk('comments/deleteComment', async (CommentId, { dispatch }) => {
  try {
    const res = await deleteSingleComment(CommentId);
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    return CommentId;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getComments.fulfilled, (state, action) => {
        state.comments = action.payload;
        state.loading = false;
      })
      .addCase(getComments.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(addComment.fulfilled, (state, action) => {
        state.comments = [action.payload, ...state.comments];
        state.loading = false;
      })
      .addCase(addComment.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(deleteComment.fulfilled, (state, action) => {
        state.comments = state.comments.filter((comment) => comment.id !== action.payload);
        state.loading = false;
      })
      .addCase(deleteComment.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      });
  },
});

export default commentsSlice.reducer;
