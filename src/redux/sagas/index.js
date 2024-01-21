import { all, call } from 'redux-saga/effects';
import authSaga from './auth/auth.sagas';
import userSaga from './user/user.sagas';

export function* rootSaga() {
  yield all([call(authSaga), call(userSaga)]);
}

export default rootSaga;
