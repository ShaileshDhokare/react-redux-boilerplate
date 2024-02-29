import { createBrowserRouter } from 'react-router-dom';
import Auth from '../layouts/Auth';
import Guest from '../layouts/Guest';
import Dashboard from '../pages/dashboard/Dashboard';
import Home from '../pages/home/Home';
import Login from '../pages/login/Login';
import Register from '../pages/register/Register';
import AuthRoute from './authRoute/AuthRoute';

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
