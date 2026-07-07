import { configureStore } from '@reduxjs/toolkit';
import alertReducer from './slices/alertSlice';
import authReducer from './slices/authSlice';
import postsReducer from './slices/postsSlice';
import answersReducer from './slices/answersSlice';
import tagsReducer from './slices/tagsSlice';
import usersReducer from './slices/usersSlice';
import commentsReducer from './slices/commentsSlice';

export const store = configureStore({
  reducer: {
    alert: alertReducer,
    auth: authReducer,
    posts: postsReducer,
    answers: answersReducer,
    tags: tagsReducer,
    users: usersReducer,
    comments: commentsReducer,
  },
});

export default store;
