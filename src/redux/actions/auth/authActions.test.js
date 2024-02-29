import {
  userLogin,
  userLoginSuccess,
  userLoginFail,
  userLogout,
  userLogoutSuccess,
  userLogoutFail,
  userRegister,
  userRegisterSuccess,
  userRegisterFail,
} from './authActions';
import {
  USER_LOGIN,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
  USER_LOGOUT,
  USER_LOGOUT_SUCCESS,
  USER_LOGOUT_FAIL,
  USER_REGISTER,
  USER_REGISTER_SUCCESS,
  USER_REGISTER_FAIL,
} from './authActionTypes';

describe('UserLogin Actions', () => {
  it('should create an action to login user', () => {
    const payload = { email: 'test@example.com', password: 'password' };
    const expectedAction = {
      type: USER_LOGIN,
      payload,
    };
    expect(userLogin(payload)).toEqual(expectedAction);
  });

  it('should create an action to handle successful user login', () => {
    const user = { id: 123, email: 'test@example.com' };
    const expectedAction = {
      type: USER_LOGIN_SUCCESS,
      payload: user,
    };
    expect(userLoginSuccess(user)).toEqual(expectedAction);
  });

  it('should create an action to handle user login failure', () => {
    const error = 'Failed to login';
    const expectedAction = {
      type: USER_LOGIN_FAIL,
      error,
    };
    expect(userLoginFail(error)).toEqual(expectedAction);
  });
});

describe('userLogout action creator', () => {
  it('should create an action to logout user', () => {
    const expectedAction = {
      type: USER_LOGOUT,
    };
    expect(userLogout()).toEqual(expectedAction);
  });

  it('should create an action to handle successful user logout', () => {
    const data = { message: 'Logged out successfully' };
    const expectedAction = {
      type: USER_LOGOUT_SUCCESS,
      payload: data,
    };
    expect(userLogoutSuccess(data)).toEqual(expectedAction);
  });

  it('should create an action to handle user logout failure', () => {
    const error = 'Failed to logout';
    const expectedAction = {
      type: USER_LOGOUT_FAIL,
      error,
    };
    expect(userLogoutFail(error)).toEqual(expectedAction);
  });
});

describe('userRegister action creator', () => {
  it('should create an action to register user', () => {
    const payload = { email: 'test@example.com', password: 'password' };
    const expectedAction = {
      type: USER_REGISTER,
      payload,
    };
    expect(userRegister(payload)).toEqual(expectedAction);
  });

  it('should create an action to handle successful user registration', () => {
    const data = { id: 123, email: 'test@example.com' };
    const expectedAction = {
      type: USER_REGISTER_SUCCESS,
      payload: data,
    };
    expect(userRegisterSuccess(data)).toEqual(expectedAction);
  });

  it('should create an action to handle user registration failure', () => {
    const error = 'Failed to register';
    const expectedAction = {
      type: USER_REGISTER_FAIL,
      error,
    };
    expect(userRegisterFail(error)).toEqual(expectedAction);
  });
});
