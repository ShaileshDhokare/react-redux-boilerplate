import { put, call, takeLatest } from 'redux-saga/effects';
import { USER_PROFILE } from '../../actions/user/userActionTypes';
import {
  userProfileFail,
  userProfileSuccess,
} from '../../actions/user/userActions';
import { userProfileApi } from '../../../services/user';
import { userLoginSuccess } from '../../actions/auth/authActions';

export function* userProfile() {
  try {
    const { data: userProfile } = yield call(userProfileApi);

    yield put(userProfileSuccess(userProfile));
    yield put(userLoginSuccess(userProfile));
  } catch (error) {
    yield put(userProfileFail(error?.response?.data));
  }
}

function* userSaga() {
  yield takeLatest(USER_PROFILE, userProfile);
}

export default userSaga;
