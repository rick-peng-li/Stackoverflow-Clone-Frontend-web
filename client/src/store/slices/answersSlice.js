import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { allAnswersData, createSingleAnswer, deleteSingleAnswer } from '../../api/answersApi';
import { voteAnswer } from '../../api/votesApi';

const initialState = {
  answers: [],
  loading: true,
  error: {},
};

export const getAnswers = createAsyncThunk('answers/getAnswers', async (id, { dispatch }) => {
  try {
    const res = await allAnswersData(id);
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const addAnswer = createAsyncThunk('answers/addAnswer', async ({ postId, formData }, { dispatch }) => {
  try {
    const res = await createSingleAnswer(postId, formData);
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

export const deleteAnswer = createAsyncThunk('answers/deleteAnswer', async (AnswerId, { dispatch }) => {
  try {
    const res = await deleteSingleAnswer(AnswerId);
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    return AnswerId;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const upvoteAnswer = createAsyncThunk('answers/upvoteAnswer', async ({ id, postId }, { dispatch }) => {
  try {
    const res = await voteAnswer(id, 'upvote');
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    dispatch(getAnswers(postId));
    return id;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const downvoteAnswer = createAsyncThunk('answers/downvoteAnswer', async ({ id, postId }, { dispatch }) => {
  try {
    const res = await voteAnswer(id, 'downvote');
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    dispatch(getAnswers(postId));
    return id;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

const answersSlice = createSlice({
  name: 'answers',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAnswers.fulfilled, (state, action) => {
        state.answers = action.payload;
        state.loading = false;
      })
      .addCase(getAnswers.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(addAnswer.fulfilled, (state, action) => {
        state.answers = [action.payload, ...state.answers];
        state.loading = false;
      })
      .addCase(addAnswer.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(deleteAnswer.fulfilled, (state, action) => {
        state.answers = state.answers.filter((answer) => answer.id !== action.payload);
        state.loading = false;
      })
      .addCase(deleteAnswer.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      });
  },
});

export default answersSlice.reducer;
