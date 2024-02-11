import { createBrowserRouter } from 'react-router-dom';
import Home from '../pages/home/Home';
import Login from '../pages/login/Login';
import Register from '../pages/register/Register';
import Dashboard from '../pages/dashboard/Dashboard';
import AuthRoute from './authRoute/AuthRoute';
import Guest from '../layouts/Guest';
import Auth from '../layouts/Auth';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Guest />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
    ],
  },
  {
    path: '/',
    element: <Auth />,
    children: [
      {
        path: '/',
        element: <AuthRoute />,
        children: [
          {
            path: '/dashboard',
            element: <Dashboard />,
          },
        ],
      },
    ],
  },
]);

export default router;
