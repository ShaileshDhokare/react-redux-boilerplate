import {
  USER_LOGIN,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
  USER_LOGOUT_SUCCESS,
  USER_LOGOUT_FAIL,
  USER_REGISTER,
  USER_REGISTER_SUCCESS,
  USER_REGISTER_FAIL,
} from '../../actions/auth/authActionTypes';

import authReducer from './authReducer';

describe('user reducer', () => {
  const initialState = {
    user: { isLoading: false, data: null, error: null },
    isAuthenticated: false,
  };

  const userData = {
    username: 'testUser',
    email: 'user@example.com',
  };

  const error = {
    message: 'Something went wrong.',
  };

  it('should return the initial state', () => {
    expect(authReducer(undefined, {})).toEqual(initialState);
  });

  it('should handle USER_LOGIN', () => {
    const action = { type: USER_LOGIN };
    const expectedState = {
      user: { isLoading: true, data: null, error: null },
      isAuthenticated: false,
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_REGISTER', () => {
    const action = { type: USER_REGISTER };
    const expectedState = {
      user: { isLoading: true, data: null, error: null },
      isAuthenticated: false,
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_LOGIN_SUCCESS', () => {
    const action = { type: USER_LOGIN_SUCCESS, payload: userData };
    const expectedState = {
      user: { isLoading: false, data: userData, error: null },
      isAuthenticated: true,
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_REGISTER_SUCCESS', () => {
    const action = { type: USER_REGISTER_SUCCESS, payload: userData };
    const expectedState = {
      user: { isLoading: false, data: userData, error: null },
      isAuthenticated: true,
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_LOGIN_FAIL', () => {
    const action = { type: USER_LOGIN_FAIL, error };
    const expectedState = {
      user: { isLoading: false, data: null, error },
      isAuthenticated: false,
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_REGISTER_FAIL', () => {
    const action = { type: USER_REGISTER_FAIL, error };
    const expectedState = {
      user: { isLoading: false, data: null, error },
      isAuthenticated: false,
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_LOGOUT_SUCCESS', () => {
    const action = { type: USER_LOGOUT_SUCCESS };
    const expectedState = {
      user: { isLoading: false, data: null, error: null },
      isAuthenticated: false,
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });

  it('should handle USER_LOGOUT_FAIL', () => {
    const action = { type: USER_LOGOUT_FAIL, error };
    const expectedState = {
      user: { isLoading: false, data: null, error },
      isAuthenticated: false,
    };
    expect(authReducer(initialState, action)).toEqual(expectedState);
  });
});
