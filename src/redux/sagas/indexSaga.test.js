import { all, call } from 'redux-saga/effects';
import authSaga from './auth/auth.sagas';
import userSaga from './user/user.sagas';
import rootSaga from '.';

describe('indexSaga', () => {
  it('should combine all saga', () => {
    const combineSaga = [call(authSaga), call(userSaga)];
    const iterator = rootSaga();
    expect(iterator.next().value).toEqual(all(combineSaga));
  });
});
