import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import Guest from './Guest';

const mockStore = configureStore([]);
const mockNavigate = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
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

describe('Guest Layout Component', () => {
  it('renders Outlet when user is not authenticated', () => {
    const initialState = {
      auth: { isAuthenticated: false },
    };
    renderComponent(initialState, <Guest />);
    expect(screen.getByText('Outlet')).toBeInTheDocument();
  });

  it('should navigate to dashboard when user is authenticated', () => {
    const initialState = {
      auth: { isAuthenticated: true },
    };
    renderComponent(initialState, <Guest />);
    expect(mockNavigate).toHaveBeenCalledWith('/dashboard');
  });
});
