import { lazy } from 'react';

const HomePage = lazy(() => import('../pages/HomePage/HomePage.component'));
const QuestionsPage = lazy(() => import('../pages/post/QuestionsPage/QuestionsPage.component'));
const AllTagsPage = lazy(() => import('../pages/tags/AllTagsPage/AllTagsPage.component'));
const AllUsersPage = lazy(() => import('../pages/users/AllUsersPage/AllUsersPage.component'));
const Login = lazy(() => import('../pages/auth/Login/Login.component'));
const Register = lazy(() => import('../pages/auth/Register/Register.component'));
const Post = lazy(() => import('../pages/post/Post/Post.component'));
const PostForm = lazy(() => import('../pages/post/PostForm/PostForm.component'));
const TagPage = lazy(() => import('../pages/tags/TagPage/TagPage.component'));
const ProfilePage = lazy(() => import('../pages/users/ProfilePage/ProfilePage.component'));
const NotFound = lazy(() => import('../pages/NotFound/NotFound.component'));

const routes = [
  {
    path: '/',
    element: HomePage,
    title: 'CLONE Stack Overflow - Where Developers Learn, Share, & Build Careers',
    layout: true,
  },
  {
    path: '/questions',
    element: QuestionsPage,
    title: 'All Questions - CLONE Stack Overflow',
    layout: true,
  },
  {
    path: '/tags',
    element: AllTagsPage,
    title: 'Tags - CLONE Stack Overflow',
    layout: true,
  },
  {
    path: '/users',
    element: AllUsersPage,
    title: 'Users - CLONE Stack Overflow',
    layout: true,
  },
  {
    path: '/register',
    element: Register,
    title: 'Sign Up - CLONE Stack Overflow',
    layout: false,
  },
  {
    path: '/login',
    element: Login,
    title: 'Log In - CLONE Stack Overflow',
    layout: false,
  },
  {
    path: '/questions/:id',
    element: Post,
    title: 'Question Details - CLONE Stack Overflow',
    layout: true,
  },
  {
    path: '/users/:id',
    element: ProfilePage,
    title: 'User Profile - CLONE Stack Overflow',
    layout: true,
  },
  {
    path: '/tags/:tagname',
    element: TagPage,
    title: 'Tag Details - CLONE Stack Overflow',
    layout: true,
  },
  {
    path: '/add/question',
    element: PostForm,
    title: 'Ask a Question - CLONE Stack Overflow',
    layout: false,
  },
  {
    path: '*',
    element: NotFound,
    title: 'Error 404',
    layout: false,
  },
];

export default routes;
