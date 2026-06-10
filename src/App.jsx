import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Provider, useDispatch } from 'react-redux';
import { store } from './redux/store';
import AppRoutes from './routes/AppRoutes';
import { checkAuth } from './redux/slices/authSlice';

// Session Restorer Hook Wrapper
const AppInitializer = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Check if token exists in localStorage, and verify with mock server
    dispatch(checkAuth());
  }, [dispatch]);

  return <>{children}</>;
};

export function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppInitializer>
          <AppRoutes />
        </AppInitializer>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
