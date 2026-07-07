import { useEffect, Suspense } from 'react';
import { Provider } from 'react-redux';
import { Routes, Route } from 'react-router-dom';

import store from './store';
import { loadUser } from './store/slices/authSlice';
import setAuthToken from './api/setAuthToken';

import routes from './router';

import Header from './components/organisms/Header/Header.component';
import Alert from './components/Alert/Alert.component';
import LayoutWrapper from './components/organisms/LayoutWrapper/LayoutWrapper.component';
import Spinner from './components/molecules/Spinner/Spinner.component';

import './App.css';

if (localStorage.token) {
  setAuthToken(localStorage.token);
}

const App = () => {
  useEffect(() => {
    store.dispatch(loadUser());
  }, []);

  return (
    <Provider store={store}>
      <div className='App'>
        <Header />
        <Alert />
        <Suspense fallback={<Spinner />}>
          <Routes>
            {routes.map((route, index) => {
              const Component = route.element;
              return (
                <Route
                  key={index}
                  path={route.path}
                  element={
                    route.layout ? (
                      <LayoutWrapper>
                        <Component />
                      </LayoutWrapper>
                    ) : (
                      <Component />
                    )
                  }
                />
              );
            })}
          </Routes>
        </Suspense>
      </div>
    </Provider>
  );
};

export default App;
