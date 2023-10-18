import { put, takeLatest } from 'redux-saga/effects';
import api from '../../../utils/api';
import { USER_LOGIN } from '../../actions/auth/actionTypes';
import { userLoginFail, userLoginSuccess } from '../../actions/auth/actions';

export function* userLogin({ payload }) {
  try {
    const user = yield api
      .post('/auth/login', payload, { params: { httpCookie: true } })
      .then((res) => res.data);

    yield put(userLoginSuccess(user));
  } catch (error) {
    yield put(userLoginFail(error));
  }
}

function* authSaga() {
  yield takeLatest(USER_LOGIN, userLogin);
}

export default authSaga;
