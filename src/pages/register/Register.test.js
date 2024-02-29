import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import Register from './Register';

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

describe('Register Component', () => {
  beforeEach(() => {
    const initialState = {
      auth: {
        isAuthenticated: false,
        user: { isLoading: false, data: null, error: null },
      },
    };
    renderComponent(initialState, <Register />);
  });

  it('renders Register component', () => {
    expect(screen.getByText('Register User')).toBeInTheDocument();
  });

  it('should display error messages for wrong input', async () => {
    await userEvent.type(screen.getByPlaceholderText('Enter username'), 'user');
    await userEvent.click(screen.getByPlaceholderText('Enter password'));
    expect(
      screen.getByText('username must be at least 6 characters')
    ).toBeInTheDocument();
  });

  it('should dispatch register action on valid input', async () => {
    await userEvent.type(
      screen.getByPlaceholderText('Enter firstname'),
      'firstname'
    );
    await userEvent.type(
      screen.getByPlaceholderText('Enter lastname'),
      'lastname'
    );
    await userEvent.type(
      screen.getByPlaceholderText('Enter username'),
      'username'
    );
    await userEvent.type(
      screen.getByPlaceholderText('Enter email'),
      'user@example.com'
    );
    await userEvent.type(
      screen.getByPlaceholderText('Enter password'),
      'password'
    );
    await userEvent.type(
      screen.getByPlaceholderText('Confirm password'),
      'password'
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Register' })
    );
    const actions = store.getActions();
    const expectedPayload = {
      type: 'USER_REGISTER',
      payload: {
        firstname: 'firstname',
        lastname: 'lastname',
        username: 'username',
        email: 'user@example.com',
        password: 'password',
      },
    };
    expect(actions[0]).toEqual(expectedPayload);
  });
});

describe('Register Component Errors', () => {
  beforeEach(() => {
    const initialState = {
      auth: {
        isAuthenticated: false,
        user: {
          isLoading: false,
          data: null,
          error: {
            data: [{ path: 'Username', message: 'Already exists' }],
          },
        },
      },
    };
    renderComponent(initialState, <Register />);
  });

  it('renders Register component with errors', () => {
    expect(screen.getByText('Username')).toBeInTheDocument();
    expect(screen.getByText('Already exists')).toBeInTheDocument();
  });
});
