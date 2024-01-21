import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { userProfile } from './redux/actions/user/actions';
import router from './routes/router';
import './styles/global.scss';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(userProfile());
  }, []);

  return <RouterProvider router={router} />;
};

export default App;
