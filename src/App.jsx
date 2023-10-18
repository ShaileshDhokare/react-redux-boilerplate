import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import store from './redux/store';

import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/global.scss';
import router from './routes/router';

const App = () => {
  return (
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  );
};

export default App;
