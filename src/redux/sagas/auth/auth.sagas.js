import { put, call, takeLatest } from 'redux-saga/effects';
import { USER_LOGIN, USER_LOGOUT } from '../../actions/auth/actionTypes';
import {
  userLoginFail,
  userLoginSuccess,
  userLogoutFail,
  userLogoutSuccess,
} from '../../actions/auth/actions';
import { loginUserApi, logoutUserApi } from '../../services/auth';

export function* userLogin({ payload }) {
  try {
    const { data: user } = yield call(loginUserApi, payload);

    yield put(userLoginSuccess(user));
  } catch (error) {
    yield put(userLoginFail(error));
  }
}

export function* userLogout() {
  try {
    const data = yield call(logoutUserApi);

    yield put(userLogoutSuccess(data));
  } catch (error) {
    yield put(userLogoutFail(error));
  }
}

function* authSaga() {
  yield takeLatest(USER_LOGIN, userLogin);
  yield takeLatest(USER_LOGOUT, userLogout);
}

export default authSaga;
