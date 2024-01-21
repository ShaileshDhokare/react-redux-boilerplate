import {
  USER_LOGIN,
  USER_LOGIN_SUCCESS,
  USER_LOGIN_FAIL,
  USER_LOGOUT,
  USER_LOGOUT_SUCCESS,
  USER_LOGOUT_FAIL,
} from './actionTypes';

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

export const userLogout = () => {
  return {
    type: USER_LOGOUT,
  };
};

export const userLogoutSuccess = (data) => {
  return {
    type: USER_LOGOUT_SUCCESS,
    payload: data,
  };
};

export const userLogoutFail = (error) => {
  return {
    type: USER_LOGOUT_FAIL,
    error,
  };
};
