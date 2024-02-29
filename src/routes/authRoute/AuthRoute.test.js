import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import AuthRoute from './AuthRoute';

const mockStore = configureStore([]);

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  Navigate: () => <div>Navigate</div>,
  Outlet: () => <div>Outlet</div>,
}));

const renderComponent = (initialState, Component) => {
  const store = mockStore(initialState);

  return render(
    <Provider store={store}>
      <BrowserRouter>{Component}</BrowserRouter>
    </Provider>
  );
};

describe('Auth Layout Component', () => {
  it('renders Outlet when user is authenticated', () => {
    const initialState = {
      auth: { isAuthenticated: true },
    };
    renderComponent(initialState, <AuthRoute />);
    expect(screen.getByText('Outlet')).toBeInTheDocument();
  });

  it('should navigate to login when user is authenticated', () => {
    const initialState = {
      auth: { isAuthenticated: false },
    };
    renderComponent(initialState, <AuthRoute />);
    expect(screen.getByText('Navigate')).toBeInTheDocument();
  });
});
