import React from 'react';
import { Provider } from 'react-redux';
import configureStore from 'redux-mock-store';
import App from './App';
import { render } from '@testing-library/react';

const mockStore = configureStore([]);
let store;

const renderComponent = (initialState, Component) => {
  store = mockStore(initialState);
  return render(<Provider store={store}>{Component}</Provider>);
};

describe('App Component', () => {
  it('should dispath action on user profile', () => {
    const initialState = { auth: { isAuthenticated: false } };
    renderComponent(initialState, <App />);
    const actions = store.getActions();
    const expectedPayload = { type: 'USER_PROFILE' };
    expect(actions[0]).toEqual(expectedPayload);
  });
});
