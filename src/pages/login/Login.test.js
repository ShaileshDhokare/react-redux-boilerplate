import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import Login from './Login';

const mockStore = configureStore([]);
let store;
const renderComponent = (initialState, Component) => {
  store = mockStore(initialState);

  return render(
    <Provider store={store}>
      <BrowserRouter>{Component}</BrowserRouter>
    </Provider>
  );
};

describe('Login Component', () => {
  beforeEach(() => {
    const initialState = {
      auth: {
        isAuthenticated: false,
        user: { isLoading: false, data: null, error: null },
      },
    };
    renderComponent(initialState, <Login />);
  });

  it('renders login component', () => {
    expect(screen.getByText('User Sign In')).toBeInTheDocument();
  });

  it('should display error messages for wrong input', async () => {
    await userEvent.type(screen.getByPlaceholderText('Enter username'), 'user');
    await userEvent.click(screen.getByPlaceholderText('Enter password'));
    expect(
      screen.getByText('username must be at least 6 characters')
    ).toBeInTheDocument();
  });

  it('should dispatch login action on valid input', async () => {
    await userEvent.type(
      screen.getByPlaceholderText('Enter username'),
      'username'
    );
    await userEvent.type(
      screen.getByPlaceholderText('Enter password'),
      'password'
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Sign In' })
    );
    const actions = store.getActions();
    const expectedPayload = {
      type: 'USER_LOGIN',
      payload: { username: 'username', password: 'password' },
    };
    expect(actions[0]).toEqual(expectedPayload);
  });
});
