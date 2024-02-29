import { call, put, takeLatest } from 'redux-saga/effects';
import authSaga, { userLogin, userLogout, userRegister } from './auth.sagas';
import {
  USER_LOGIN,
  USER_LOGOUT,
  USER_REGISTER,
} from '../../actions/auth/authActionTypes';
import {
  loginUserApi,
  logoutUserApi,
  registerUserApi,
} from '../../../services/auth';
import {
  userLoginFail,
  userLoginSuccess,
  userLogoutSuccess,
  userLogoutFail,
  userRegisterSuccess,
  userRegisterFail,
} from '../../actions/auth/authActions';
import { userProfileSuccess } from '../../actions/user/userActions';

describe('Test Auth sagas', () => {
  it('should call saga functions based on actions', () => {
    const iterator = authSaga();
    expect(iterator.next().value).toEqual(takeLatest(USER_LOGIN, userLogin));
    expect(iterator.next().value).toEqual(takeLatest(USER_LOGOUT, userLogout));
    expect(iterator.next().value).toEqual(
      takeLatest(USER_REGISTER, userRegister)
    );
  });
});

describe('Test User Login saga', () => {
  it('should call api and dispatch success action', () => {
    const userLoginData = { id: 123, name: 'John Doe' };
    const payload = { email: 'test@example.com', password: 'password' };
    const iteratorUserLogin = userLogin({ payload });

    expect(iteratorUserLogin.next().value).toEqual(call(loginUserApi, payload));
    expect(iteratorUserLogin.next({ data: userLoginData }).value).toEqual(
      put(userLoginSuccess(userLoginData))
    );
    expect(iteratorUserLogin.next().value).toEqual(
      put(userProfileSuccess(userLoginData))
    );
    expect(iteratorUserLogin.next().done).toBe(true);
  });

  it('should handle api errors and dispatch fail action', () => {
    const error = new Error('Failed to fetch user profile');
    const payload = { email: 'test@example.com', password: 'password' };
    const iteratorUserLogin = userLogin({ payload });

    expect(iteratorUserLogin.next().value).toEqual(call(loginUserApi, payload));
    expect(iteratorUserLogin.throw(error).value).toEqual(
      put(userLoginFail(error?.response?.data))
    );
    expect(iteratorUserLogin.next().done).toBe(true);
  });
});

describe('Test User Logout saga', () => {
  it('should call api and dispatch success action', () => {
    const userLogoutData = { message: 'Logout successfully' };
    const iteratorUserLogout = userLogout();

    expect(iteratorUserLogout.next().value).toEqual(call(logoutUserApi));
    expect(iteratorUserLogout.next({ data: userLogoutData }).value).toEqual(
      put(userLogoutSuccess(userLogoutData))
    );
    expect(iteratorUserLogout.next().done).toBe(true);
  });

  it('should handle api errors and dispatch fail action', () => {
    const error = new Error('Failed to fetch user profile');
    const iteratorUserLogout = userLogout();

    expect(iteratorUserLogout.next().value).toEqual(call(logoutUserApi));
    expect(iteratorUserLogout.throw(error).value).toEqual(
      put(userLogoutFail(error?.response?.data))
    );
    expect(iteratorUserLogout.next().done).toBe(true);
  });
});

describe('Test User Register saga', () => {
  it('should call api and dispatch success action', () => {
    const userRegisterData = { id: 123, name: 'John Doe' };
    const payload = {
      name: 'John Doe',
      email: 'test@example.com',
      password: 'password',
    };
    const iteratorUserRegister = userRegister({ payload });

    expect(iteratorUserRegister.next().value).toEqual(
      call(registerUserApi, payload)
    );
    expect(iteratorUserRegister.next({ data: userRegisterData }).value).toEqual(
      put(userRegisterSuccess(userRegisterData))
    );
    expect(iteratorUserRegister.next().value).toEqual(
      put(userProfileSuccess(userRegisterData))
    );
    expect(iteratorUserRegister.next().done).toBe(true);
  });

  it('should handle api errors and dispatch fail action', () => {
    const error = new Error('Failed to fetch user profile');
    const payload = {
      name: 'John Doe',
      email: 'test@example.com',
      password: 'password',
    };
    const iteratorUserRegister = userRegister({ payload });

    expect(iteratorUserRegister.next().value).toEqual(
      call(registerUserApi, payload)
    );
    expect(iteratorUserRegister.throw(error).value).toEqual(
      put(userRegisterFail(error?.response?.data))
    );
    expect(iteratorUserRegister.next().done).toBe(true);
  });
});
