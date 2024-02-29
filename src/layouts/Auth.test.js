import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import Auth from './Auth';

const mockStore = configureStore([]);
const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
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
      user: { userProfile: { data: { firstname: 'John', lastname: 'Doe' } } },
    };
    renderComponent(initialState, <Auth />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('should navigate to login when user is authenticated', () => {
    const initialState = {
      auth: { isAuthenticated: false },
      user: { userProfile: { data: { firstname: 'John', lastname: 'Doe' } } },
    };
    renderComponent(initialState, <Auth />);
    expect(mockNavigate).toHaveBeenCalledWith('/login');
  });
});
