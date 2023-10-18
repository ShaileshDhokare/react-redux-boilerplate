import { USER_LOGIN, USER_LOGIN_SUCCESS, USER_LOGIN_FAIL } from './actionTypes';

export const userLogin = (payload) => {
  return {
    type: USER_LOGIN,
    payload,
  };
};

export const userLoginSuccess = (user) => {
  return {
    type: USER_LOGIN_SUCCESS,
    payload: user,
  };
};

export const userLoginFail = (error) => {
  return {
    type: USER_LOGIN_FAIL,
    error,
  };
};
