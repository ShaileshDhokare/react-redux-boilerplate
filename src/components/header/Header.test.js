import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import Header from './Header';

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

describe('Header Component', () => {
  it('should render navbar with username', () => {
    const initialState = {
      user: { userProfile: { data: { firstname: 'John', lastname: 'Doe' } } },
    };
    renderComponent(initialState, <Header />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
  });

  it('should dispath action on user logout', () => {
    const initialState = {
      user: { userProfile: { data: { firstname: 'John', lastname: 'Doe' } } },
    };
    renderComponent(initialState, <Header />);
    fireEvent.click(screen.getByText('John Doe'));
    fireEvent.click(screen.getByText('Logout'));
    waitFor(() => {
      const actions = store.getActions();
      const expectedPayload = { type: 'USER_LOGOUT' };
      expect(actions[0]).toEqual(expectedPayload);
    });
  });
});
