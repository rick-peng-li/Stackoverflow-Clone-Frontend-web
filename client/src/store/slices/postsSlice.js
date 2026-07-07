import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { allPostsData, singlePostData, allTagPostsData, createSinglePost, deleteSinglePost } from '../../api/postsApis';
import { votePost } from '../../api/votesApi';

const initialState = {
  posts: [],
  post: null,
  loading: true,
  error: {},
};

export const getPosts = createAsyncThunk('posts/getPosts', async (_, { dispatch }) => {
  try {
    const res = await allPostsData();
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const getPost = createAsyncThunk('posts/getPost', async (id, { dispatch }) => {
  try {
    const res = await singlePostData(id);
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const getTagPosts = createAsyncThunk('posts/getTagPosts', async (tagName, { dispatch }) => {
  try {
    const res = await allTagPostsData(tagName);
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const addPost = createAsyncThunk('posts/addPost', async (formData, { dispatch }) => {
  try {
    const res = await createSinglePost(formData);
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    dispatch(getPosts());
    return res.data.data;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const deletePost = createAsyncThunk('posts/deletePost', async (id, { dispatch }) => {
  try {
    const res = await deleteSinglePost(id);
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    return id;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const upvotePost = createAsyncThunk('posts/upvotePost', async (id, { dispatch }) => {
  try {
    const res = await votePost(id, 'upvote');
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    dispatch(getPost(id));
    return id;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

export const downvotePost = createAsyncThunk('posts/downvotePost', async (id, { dispatch }) => {
  try {
    const res = await votePost(id, 'downvote');
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: res.data.message, alertType: 'success' },
    });
    dispatch(getPost(id));
    return id;
  } catch (err) {
    dispatch({
      type: 'alert/setAlert',
      payload: { msg: err.response.data.message, alertType: 'danger' },
    });
    throw err;
  }
});

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getPosts.fulfilled, (state, action) => {
        state.posts = action.payload;
        state.loading = false;
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(getPost.fulfilled, (state, action) => {
        state.post = action.payload;
        state.loading = false;
      })
      .addCase(getPost.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(getTagPosts.fulfilled, (state, action) => {
        state.posts = action.payload;
        state.loading = false;
      })
      .addCase(getTagPosts.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(addPost.fulfilled, (state, action) => {
        state.posts = [action.payload, ...state.posts];
        state.loading = false;
      })
      .addCase(addPost.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.posts = state.posts.filter((post) => post.id !== action.payload);
        state.loading = false;
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.error = action.error;
        state.loading = false;
      });
  },
});

export default postsSlice.reducer;
