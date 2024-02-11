import { loginUserApi, logoutUserApi } from '@/services/auth';
import { call, put, takeLatest } from 'redux-saga/effects';
import { registerUserApi } from '../../../services/auth';
import {
  USER_LOGIN,
  USER_LOGOUT,
  USER_REGISTER,
} from '../../actions/auth/actionTypes';
import {
  userLoginFail,
  userLoginSuccess,
  userLogoutFail,
  userLogoutSuccess,
  userRegisterFail,
  userRegisterSuccess,
} from '../../actions/auth/actions';
import { userProfileSuccess } from '../../actions/user/actions';

export function* userLogin({ payload }) {
  try {
    const { data: user } = yield call(loginUserApi, payload);

    yield put(userLoginSuccess(user.data));
    yield put(userProfileSuccess(user.data));
  } catch (error) {
    yield put(userLoginFail(error?.response?.data));
  }
}

export function* userLogout() {
  try {
    const { data } = yield call(logoutUserApi);

    yield put(userLogoutSuccess(data));
  } catch (error) {
    yield put(userLogoutFail(error?.response?.data));
  }
}

export function* userRegister({ payload }) {
  try {
    const { data: user } = yield call(registerUserApi, payload);

    yield put(userRegisterSuccess(user.data));
    yield put(userProfileSuccess(user.data));
  } catch (error) {
    yield put(userRegisterFail(error?.response?.data));
  }
}

function* authSaga() {
  yield takeLatest(USER_LOGIN, userLogin);
  yield takeLatest(USER_LOGOUT, userLogout);
  yield takeLatest(USER_REGISTER, userRegister);
}

export default authSaga;
